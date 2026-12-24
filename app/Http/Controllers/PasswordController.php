<?php

namespace App\Http\Controllers;

use App\Support\DemoData;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/** Ganti password: tiap pengguna untuk akunnya sendiri, atau Owner untuk akun mana pun. */
class PasswordController extends Controller
{
    public function updateOwn(Request $request)
    {
        $user = $request->user();
        abort_unless($user?->crm_id, 401);
        $data = $request->validate([
            'current_password' => ['required', 'string', 'max:255'],
            'password' => ['required', 'string', 'max:255', 'confirmed'],
        ]);

        if (! Hash::check($data['current_password'], $user->password)) {
            return response()->json(['message' => 'Password saat ini salah.'], 422);
        }
        if ($problem = DemoData::passwordProblem($data['password'], $user->username, 8)) {
            return response()->json(['message' => $problem], 422);
        }

        DB::transaction(function () use ($user, $data, $request) {
            DB::table('users')->where('id', $user->id)->update([
                'password' => Hash::make($data['password']),
                'remember_token' => null,
                'updated_at' => now(),
            ]);
            // Sesi lain milik akun ini dikeluarkan; sesi yang sedang dipakai tetap masuk.
            DB::table('sessions')->where('user_id', $user->id)->where('id', '!=', $request->session()->getId())->delete();
        });

        return response()->noContent();
    }

    public function resetUser(Request $request, string $crmId)
    {
        $owner = $request->user();
        abort_unless($owner?->crm_id, 401);
        abort_unless($owner->role === 'owner', 403, 'Hanya Owner yang boleh mengganti password pengguna lain.');
        // Password Owner diminta setiap kali, supaya perangkat yang ditinggal terbuka tidak bisa dipakai.
        $data = $request->validate(['current_password' => ['required', 'string', 'max:255']]);
        if (! Hash::check($data['current_password'], $owner->password)) {
            return response()->json(['message' => 'Password Anda salah.'], 422);
        }

        $target = DB::table('users')->where('crm_id', $crmId)->first();
        abort_unless($target, 404, 'Pengguna tidak ditemukan.');
        // Password baru dibuat server, ditampilkan sekali, dan hanya disimpan dalam bentuk hash.
        $password = Str::password(12, symbols: false);

        DB::transaction(function () use ($target, $password, $owner, $request) {
            DB::table('users')->where('id', $target->id)->update([
                'password' => Hash::make($password),
                'remember_token' => null,
                'updated_at' => now(),
            ]);
            $sessions = DB::table('sessions')->where('user_id', $target->id);
            if ($target->id === $owner->id) {
                $sessions->where('id', '!=', $request->session()->getId());
            }
            $sessions->delete();
        });

        return response()->json(['password' => $password])->header('Cache-Control', 'no-store');
    }
}
