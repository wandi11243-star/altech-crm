<?php

namespace App\Http\Controllers;

use App\Support\FollowUp;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/** Lonceng notifikasi di website. */
class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $user = $this->user($request);
        // Ringkasan hari ini dibuat saat lonceng diminta, jadi tidak butuh jadwal di server.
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
        ]);
    }

    public function read(Request $request)
    {
        DB::table('crm_notifications')->where('user_id', $this->user($request)->id)->whereNull('read_at')->update(['read_at' => now()]);

        return response()->noContent();
    }

    private function user(Request $request)
    {
        abort_unless($request->user()?->crm_id, 401);

        return $request->user();
    }
}
