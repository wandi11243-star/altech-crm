<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class CrmDemoController extends Controller
{
    public function show()
    {
        return view('crm');
    }

    public function load(Request $request)
    {
        if (! $request->user()) {
            return response()->json([
                'users' => DB::table('users')->whereNotNull('crm_id')
                    ->get(['username as user', 'name as nama', 'role']),
            ]);
        }

        $row = DB::table('crm_demo_states')->find(1);
        abort_unless($row, 503, 'Jalankan php artisan db:seed.');

        return response()->json([
            'state' => json_decode($row->payload, true, flags: JSON_THROW_ON_ERROR),
            'version' => $row->version,
            'me' => [
                'id' => $request->user()->crm_id,
                'nama' => $request->user()->name,
                'role' => $request->user()->role,
            ],
        ]);
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'username' => ['required', 'string', 'max:100'],
            'password' => ['required', 'string', 'max:255'],
        ]);

        if (! Auth::attempt($credentials)) {
            return response()->json(['message' => 'Username atau password salah.'], 422);
        }

        $request->session()->regenerate();

        return response()->noContent();
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->noContent();
    }

    public function save(Request $request)
    {
        abort_unless($request->user()?->crm_id, 401);

        $data = $request->validate([
            'version' => ['required', 'integer', 'min:0'],
            'state' => ['required', 'array'],
        ]);
        $state = $data['state'];
        $state['me'] = null;
        $state['users'] = DB::table('users')->whereNotNull('crm_id')
            ->get(['crm_id as id', 'username as user', 'name as nama', 'role'])->all();

        $updated = DB::table('crm_demo_states')
            ->where('id', 1)
            ->where('version', $data['version'])
            ->update([
                'payload' => json_encode($state, JSON_THROW_ON_ERROR),
                'version' => $data['version'] + 1,
            ]);

        abort_unless($updated, 409, 'Data demo sudah berubah. Muat ulang halaman.');

        return response()->json(['version' => $data['version'] + 1]);
    }
}
