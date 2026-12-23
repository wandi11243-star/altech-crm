<?php

namespace App\Http\Controllers;

use App\Support\FollowUp;
use App\Support\PushSender;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/** Lonceng di website dan pendaftaran notifikasi HP. */
class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $user = $this->user($request);
        // Lonceng tetap terisi walau jadwal otomatis di server belum jalan hari ini.
        // Selama belum dibaca, angkanya mengikuti jadwal terbaru.
        $key = ['user_id' => $user->id, 'day' => today()->toDateString()];
        $row = DB::table('crm_notifications')->where($key)->first();
        if (! $row?->read_at && $digest = FollowUp::digest($user)) {
            DB::table('crm_notifications')->upsert([$key + $digest], ['user_id', 'day'], ['title', 'body']);
        }

        return response()->json([
            'items' => DB::table('crm_notifications')->where('user_id', $user->id)->orderByDesc('day')->limit(30)
                ->get(['id', 'day', 'title', 'body', 'read_at']),
            'unread' => DB::table('crm_notifications')->where('user_id', $user->id)->whereNull('read_at')->count(),
            'devices' => DB::table('crm_push_subscriptions')->where('user_id', $user->id)->count(),
        ]);
    }

    public function read(Request $request)
    {
        DB::table('crm_notifications')->where('user_id', $this->user($request)->id)->whereNull('read_at')->update(['read_at' => now()]);

        return response()->noContent();
    }

    public function key(Request $request, PushSender $push)
    {
        $this->user($request);

        return response()->json(['key' => $push->publicKey()]);
    }

    public function subscribe(Request $request)
    {
        $user = $this->user($request);
        $data = $request->validate([
            'endpoint' => ['required', 'string', 'max:2000', function ($attribute, $value, $fail) {
                if (! PushSender::allowsEndpoint($value)) {
                    $fail('Layanan notifikasi browser ini tidak didukung.');
                }
            }],
            'keys.p256dh' => ['required', 'string', 'max:200', 'regex:/^[A-Za-z0-9_\-+\/=]+$/'],
            'keys.auth' => ['required', 'string', 'max:100', 'regex:/^[A-Za-z0-9_\-+\/=]+$/'],
        ]);
        // Satu perangkat hanya milik pengguna yang terakhir login di situ.
        DB::table('crm_push_subscriptions')->updateOrInsert(['endpoint_hash' => hash('sha256', $data['endpoint'])], [
            'user_id' => $user->id,
            'endpoint' => $data['endpoint'],
            'p256dh' => $data['keys']['p256dh'],
            'auth' => $data['keys']['auth'],
            'updated_at' => now(),
        ]);

        return response()->noContent();
    }

    public function unsubscribe(Request $request)
    {
        $user = $this->user($request);
        $data = $request->validate(['endpoint' => ['required', 'string', 'max:2000']]);
        DB::table('crm_push_subscriptions')->where('user_id', $user->id)
            ->where('endpoint_hash', hash('sha256', $data['endpoint']))->delete();

        return response()->noContent();
    }

    public function test(Request $request, PushSender $push)
    {
        $sent = $push->send($this->user($request)->id, [
            'title' => 'Notifikasi ALTECH CRM aktif', 'body' => 'Pengingat follow-up akan muncul seperti ini.', 'go' => 'followup',
        ]);

        return response()->json(['sent' => $sent]);
    }

    private function user(Request $request)
    {
        abort_unless($request->user()?->crm_id, 401);

        return $request->user();
    }
}
