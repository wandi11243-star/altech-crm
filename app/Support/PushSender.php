<?php

namespace App\Support;

use GuzzleHttp\Client;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Minishlink\WebPush\Subscription;
use Minishlink\WebPush\VAPID;
use Minishlink\WebPush\WebPush;
use Throwable;

/** Mengirim notifikasi ke HP dan browser yang sudah mengizinkan. */
class PushSender
{
    /** Layanan push resmi browser. Alamat lain ditolak supaya server tidak bisa disuruh menghubungi alamat sembarang. */
    private const HOSTS = ['fcm.googleapis.com', 'push.services.mozilla.com', 'push.apple.com', 'notify.windows.com'];

    public static function allowsEndpoint(string $endpoint): bool
    {
        $url = parse_url($endpoint);
        if (($url['scheme'] ?? '') !== 'https' || isset($url['port']) || isset($url['user'])) {
            return false;
        }
        $host = strtolower($url['host'] ?? '');
        foreach (self::HOSTS as $allowed) {
            if ($host === $allowed || str_ends_with($host, '.'.$allowed)) {
                return true;
            }
        }

        return false;
    }

    public function publicKey(): ?string
    {
        return $this->keys()['publicKey'] ?? null;
    }

    /** Jumlah perangkat yang berhasil menerima. Langganan yang sudah mati dihapus. */
    public function send(int $userId, array $message): int
    {
        $devices = DB::table('crm_push_subscriptions')->where('user_id', $userId)->get();
        $keys = $devices->isEmpty() ? null : $this->keys();
        if (! $keys) {
            return 0;
        }

        $url = (string) config('app.url');
        $push = new WebPush(
            ['VAPID' => ['subject' => str_starts_with($url, 'https://') ? $url : 'mailto:info@altechkreasindo.id'] + $keys],
            ['TTL' => 43200, 'urgency' => 'high'],
            new Client(['timeout' => 10, 'connect_timeout' => 5, 'allow_redirects' => false, 'http_errors' => false]),
        );

        $sent = 0;
        foreach ($devices as $device) {
            try {
                $report = $push->sendOneNotification(
                    new Subscription($device->endpoint, $device->p256dh, $device->auth, 'aes128gcm'),
                    json_encode($message, JSON_THROW_ON_ERROR),
                );
                if ($report->isSuccess()) {
                    $sent++;
                } elseif ($report->isSubscriptionExpired()) {
                    DB::table('crm_push_subscriptions')->where('id', $device->id)->delete();
                } else {
                    // Alamat perangkat bersifat rahasia, jadi tidak ikut ditulis ke log.
                    $reason = str_replace($device->endpoint, '[perangkat]', $report->getReason());
                    logger()->warning('Notifikasi gagal dikirim', ['user' => $userId, 'reason' => $reason]);
                }
            } catch (Throwable $e) {
                // Satu perangkat bermasalah tidak boleh menghentikan yang lain.
                report($e);
            }
        }

        return $sent;
    }

    /** @return array{publicKey: string, privateKey: string}|null */
    private function keys(): ?array
    {
        try {
            $row = DB::table('crm_push_keys')->find(1);
            if (! $row) {
                $new = VAPID::createVapidKeys();
                DB::table('crm_push_keys')->insertOrIgnore([
                    'id' => 1, 'public_key' => $new['publicKey'], 'private_key' => Crypt::encryptString($new['privateKey']),
                ]);
                $row = DB::table('crm_push_keys')->find(1);
            }

            return ['publicKey' => $row->public_key, 'privateKey' => Crypt::decryptString($row->private_key)];
        } catch (Throwable $e) {
            report($e);

            return null;
        }
    }
}
