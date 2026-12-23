<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>ALTECH CRM · PT Altech Kreasindo (Batam)</title>
<meta name="description" content="Sistem CRM, penjualan, gudang & pengiriman PT Altech Kreasindo Batam — dealer resmi Hisense, Philips, Siemens">
<meta name="theme-color" content="#121418">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/pwa/icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="/pwa/apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="ALTECH CRM">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
{{ Vite::fonts() }}
@vite(['resources/css/app.css'])
<meta name="csrf-token" content="{{ csrf_token() }}">
</head>
<body>
<div id="app" class="min-h-screen"></div>
<div id="modalRoot"></div>
<div id="toastRoot" role="status" aria-live="polite" class="fixed bottom-24 md:bottom-5 left-1/2 -translate-x-1/2 z-[60] flex flex-col gap-2 items-center w-max max-w-[calc(100vw-2rem)]"></div>
<div id="printArea"></div>
<script src="/crm-followup.js?v={{ substr(md5_file(public_path('crm-followup.js')), 0, 12) }}" nonce="{{ Vite::cspNonce() }}"></script>
<script src="/crm-demo.js?v={{ substr(md5_file(public_path('crm-demo.js')), 0, 12) }}" nonce="{{ Vite::cspNonce() }}"></script>
</body>
</html>
