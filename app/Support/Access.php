<?php

namespace App\Support;

use App\Models\User;
use Illuminate\Support\Facades\DB;

/**
 * Hak akses per peran dan per halaman: none (tidak ada), view (lihat), edit (lihat dan ubah).
 * Owner selalu punya akses penuh supaya pengaturan tidak bisa mengunci semua orang.
 */
class Access
{
    public const LEVELS = ['none' => 0, 'view' => 1, 'edit' => 2];

    public const ROLES = ['owner', 'admin', 'sales', 'gudang', 'checker', 'supir'];

    public const PAGES = [
        'dash' => 'Dashboard',
        'pelanggan' => 'Pelanggan (CRM)',
        'followup' => 'Follow-up Pelanggan',
        'kunjungan' => 'Kunjungan Sales',
        'penawaran' => 'Penawaran Proyek',
        'penjualan' => 'Sales Order',
        'promo' => 'Program & Promo',
        'katalog' => 'Katalog & SKU',
        'stok' => 'Stok & Barang Masuk',
        'garansi' => 'Garansi & Klaim',
        'suratjalan' => 'Surat Jalan',
        'gudang' => 'Trip & Muatan',
        'pengantaran' => 'Pengantaran',
        'piutang' => 'Invoice & Piutang',
        'verifikasi' => 'Verifikasi Pembayaran',
        'keuangan' => 'Laporan Keuangan',
        'target' => 'Target & Bonus',
        'analisa' => 'Analisa Bisnis',
        'pengaturan' => 'Pengaturan',
    ];

    /** Akses awal = menu yang dulu terlihat oleh peran itu, dengan hak ubah. */
    private const DEFAULTS = [
        'dash' => ['owner', 'admin', 'sales', 'gudang', 'checker', 'supir'],
        'pelanggan' => ['owner', 'admin', 'sales'],
        'followup' => ['owner', 'admin', 'sales'],
        'kunjungan' => ['owner', 'admin', 'sales'],
        'penawaran' => ['owner', 'admin', 'sales'],
        'penjualan' => ['owner', 'admin', 'sales'],
        'promo' => ['owner', 'admin', 'sales'],
        'katalog' => ['owner', 'admin', 'sales', 'gudang'],
        'stok' => ['owner', 'admin', 'gudang', 'checker'],
        'garansi' => ['owner', 'admin', 'sales', 'gudang'],
        'suratjalan' => ['owner', 'admin', 'gudang'],
        'gudang' => ['owner', 'gudang', 'checker'],
        'pengantaran' => ['owner', 'admin', 'gudang', 'supir'],
        'piutang' => ['owner', 'admin', 'sales'],
        'verifikasi' => ['owner', 'admin'],
        'keuangan' => ['owner', 'admin'],
        'target' => ['owner', 'sales'],
        'analisa' => ['owner'],
        'pengaturan' => ['owner', 'admin'],
    ];

    private static ?array $matrix = null;

    public static function defaults(): array
    {
        $matrix = [];
        foreach (self::ROLES as $role) {
            foreach (self::DEFAULTS as $page => $roles) {
                $matrix[$role][$page] = in_array($role, $roles, true) ? 'edit' : 'none';
            }
        }

        return $matrix;
    }

    /** @return array<string, array<string, string>> peran → halaman → level */
    public static function matrix(): array
    {
        if (self::$matrix !== null) {
            return self::$matrix;
        }

        $matrix = self::defaults();
        foreach (DB::table('crm_role_access')->get() as $row) {
            if (isset($matrix[$row->role][$row->page], self::LEVELS[$row->level])) {
                $matrix[$row->role][$row->page] = $row->level;
            }
        }
        $matrix['owner'] = array_fill_keys(array_keys(self::PAGES), 'edit');

        return self::$matrix = $matrix;
    }

    public static function forget(): void
    {
        self::$matrix = null;
    }

    /** @return array<string, string> halaman → level untuk satu pengguna */
    public static function of(?User $user): array
    {
        return self::matrix()[$user?->role] ?? array_fill_keys(array_keys(self::PAGES), 'none');
    }

    /** Benar bila pengguna punya level minimal itu di salah satu halaman yang disebut. */
    public static function can(?User $user, string|array $pages, string $level = 'view'): bool
    {
        if (! $user?->crm_id) {
            return false;
        }
        $access = self::of($user);
        foreach ((array) $pages as $page) {
            if (self::LEVELS[$access[$page] ?? 'none'] >= self::LEVELS[$level]) {
                return true;
            }
        }

        return false;
    }

    public static function authorize(?User $user, string|array $pages, string $level = 'view'): void
    {
        abort_unless($user?->crm_id, 401);
        abort_unless(self::can($user, $pages, $level), 403, 'Anda tidak punya akses '.($level === 'edit' ? 'ubah' : 'lihat').' untuk '.self::label($pages).'.');
    }

    public static function label(string|array $pages): string
    {
        return implode(' / ', array_map(fn ($page) => self::PAGES[$page] ?? $page, (array) $pages));
    }

    public static function save(array $matrix): void
    {
        DB::transaction(function () use ($matrix) {
            DB::table('crm_role_access')->delete();
            $rows = [];
            foreach ($matrix as $role => $pages) {
                if ($role === 'owner') {
                    continue;
                }
                foreach ($pages as $page => $level) {
                    $rows[] = ['role' => $role, 'page' => $page, 'level' => $level];
                }
            }
            DB::table('crm_role_access')->insert($rows);
        });
        self::forget();
    }
}
