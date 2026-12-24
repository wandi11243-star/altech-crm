<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/** Owner menambah, menonaktifkan, dan menghapus akun anggota tim. */
class UserController extends Controller
{
    private const ROLES = ['owner', 'admin', 'sales', 'gudang', 'checker', 'supir'];

    public function store(Request $request)
    {
        $owner = $this->owner($request);
        // Login memakai huruf kecil, jadi username disimpan dengan bentuk yang sama.
        $request->merge(['username' => Str::lower(trim((string) $request->input('username')))]);
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'username' => ['required', 'string', 'regex:/^[a-z0-9._-]{3,30}$/', 'unique:users,username'],
            'role' => ['required', 'in:'.implode(',', self::ROLES)],
            'current_password' => ['required', 'string', 'max:255'],
        ], [
            'username.regex' => 'Username 3–30 karakter: huruf kecil, angka, titik, strip, atau garis bawah, tanpa spasi.',
            'username.unique' => 'Username itu sudah dipakai.',
        ]);
        if (! Hash::check($data['current_password'], $owner->password)) {
            return response()->json(['message' => 'Password Anda salah.'], 422);
        }

        $password = Str::password(12, symbols: false);
        $user = ['id' => 'u-'.Str::lower(Str::random(10)), 'user' => $data['username'], 'nama' => $data['name'], 'role' => $data['role']];

        DB::transaction(function () use ($user, $password) {
            $row = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            abort_unless($row, 503, 'Data CRM belum terpasang.');
            DB::table('users')->insert([
                'crm_id' => $user['id'],
                'name' => $user['nama'],
                'username' => $user['user'],
                'email' => $user['user'].'@altech.example',
                'role' => $user['role'],
                'password' => Hash::make($password),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            // Daftar tim di data aplikasi ikut ditambah. Versi tidak naik: simpan data selalu memakai daftar dari tabel users.
            $state = json_decode($row->payload, flags: JSON_THROW_ON_ERROR);
            $state->users = [...$state->users, (object) $user];
            DB::table('crm_demo_states')->where('id', 1)->update(['payload' => json_encode($state, JSON_THROW_ON_ERROR)]);
        });

        return response()->json(['user' => $user, 'password' => $password], 201)->header('Cache-Control', 'no-store');
    }

    /** Akun nonaktif tidak bisa login, tetapi nama dan riwayatnya tetap ada. */
    public function status(Request $request, string $crmId)
    {
        $data = $request->validate(['active' => ['required', 'boolean']]);
        $target = $this->target($request, $crmId);

        DB::transaction(function () use ($target, $data) {
            DB::table('users')->where('id', $target->id)->update([
                'disabled_at' => $data['active'] ? null : now(),
                'remember_token' => null,
                'updated_at' => now(),
            ]);
            if (! $data['active']) {
                DB::table('sessions')->where('user_id', $target->id)->delete();
            }
        });

        return response()->noContent();
    }

    /** Hanya akun yang belum pernah dipakai bekerja yang bisa dihapus, supaya riwayat tidak kehilangan nama. */
    public function destroy(Request $request, string $crmId)
    {
        $target = $this->target($request, $crmId);

        DB::transaction(function () use ($target, $crmId) {
            $row = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            abort_unless($row, 503, 'Data CRM belum terpasang.');
            $state = json_decode($row->payload, flags: JSON_THROW_ON_ERROR);
            $state->users = array_values(array_filter($state->users, fn ($user) => $user->id !== $crmId));
            $payload = json_encode($state, JSON_THROW_ON_ERROR);
            abort_if($this->hasRecords($crmId, $payload), 422, 'Akun ini sudah punya data (pelanggan, order, kunjungan, atau riwayat), jadi tidak bisa dihapus. Pakai Nonaktifkan.');

            DB::table('sessions')->where('user_id', $target->id)->delete();
            DB::table('users')->where('id', $target->id)->delete();
            DB::table('crm_demo_states')->where('id', 1)->update(['payload' => $payload]);
        });

        return response()->noContent();
    }

    private function owner(Request $request)
    {
        $owner = $request->user();
        abort_unless($owner?->crm_id, 401);
        abort_unless($owner->role === 'owner', 403, 'Hanya Owner yang boleh mengelola pengguna.');

        return $owner;
    }

    /** Akun yang akan diubah, setelah password Owner dicocokkan. Owner tidak bisa mengenai akunnya sendiri. */
    private function target(Request $request, string $crmId)
    {
        $owner = $this->owner($request);
        $data = $request->validate(['current_password' => ['required', 'string', 'max:255']]);
        abort_unless(Hash::check($data['current_password'], $owner->password), 422, 'Password Anda salah.');
        abort_if($crmId === $owner->crm_id, 422, 'Akun yang sedang Anda pakai tidak bisa diubah dari sini.');
        $target = DB::table('users')->where('crm_id', $crmId)->first();
        abort_unless($target, 404, 'Pengguna tidak ditemukan.');

        return $target;
    }

    private function hasRecords(string $crmId, string $stateWithoutAccount): bool
    {
        $columns = [
            'crm_customers' => ['pic'], 'crm_orders' => ['sales'], 'crm_payments' => ['diterima', 'verifiedBy'],
            'crm_follow_ups' => ['sales'], 'crm_tier_logs' => ['by'],
        ];
        foreach ($columns as $table => $names) {
            foreach ($names as $name) {
                if (DB::table($table)->where($name, $crmId)->exists()) {
                    return true;
                }
            }
        }

        return str_contains($stateWithoutAccount, json_encode($crmId));
    }
}
