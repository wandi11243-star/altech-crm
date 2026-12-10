<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ALTECH CRM · PT Altech Kreasindo (Batam)</title>
<meta name="description" content="Sistem CRM, penjualan, gudang & pengiriman PT Altech Kreasindo Batam — dealer resmi Hisense, Philips, Siemens">
<script src="https://cdn.tailwindcss.com"></script>
<script>
if(window.tailwind)tailwind.config={theme:{extend:{colors:{
  deep:'#121418',navy:'#1E2128',navy2:'#2D313A',ink:'#16181D',blue:'#D92E35',blue2:'#B0232A',sky:'#F59A9E',skysoft:'#FDEEEF',red:'#D92E35',reddim:'#A51F25',cream:'#F5F5F7',paper:'#FFFFFF',slate:'#62656E',line:'#E6E6EA',ok:'#2F9E6B',warn:'#D08A1E',bad:'#C62828',info:'#2563EB',his:'#0EA5A0',phl:'#2563EB',sie:'#C2780A'},
  fontFamily:{display:['"Plus Jakarta Sans"','system-ui','sans-serif'],sans:['Inter','system-ui','sans-serif'],mono:['"JetBrains Mono"','ui-monospace','monospace']}}}};
</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
  body{background:#F0F0F3;font-family:Inter,system-ui,sans-serif;color:#16181D}
  .u-label{letter-spacing:.16em;text-transform:uppercase;font-family:"JetBrains Mono",ui-monospace,monospace}
  ::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:#c5ccd8;border-radius:6px}
  .fade{animation:f .28s ease both}@keyframes f{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
  .tabular{font-variant-numeric:tabular-nums}
  .grid-bg{background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:28px 28px}
  @media print{body *{visibility:hidden}#printArea,#printArea *{visibility:visible}#printArea{display:block!important;position:absolute;left:0;top:0;width:100%;padding:24px}}
  #printArea{display:none}
  input:focus,select:focus,textarea:focus{outline:none;border-color:#D92E35!important;box-shadow:0 0 0 3px rgba(217,46,53,.14)}
</style>
<meta name="csrf-token" content="{{ csrf_token() }}">
</head>
<body>
<div id="app" class="min-h-screen"></div>
<div id="modalRoot"></div>
<div id="toastRoot" class="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] flex flex-col gap-2 items-center"></div>
<div id="printArea"></div>
<script src="/crm-demo.js?v={{ filemtime(public_path('crm-demo.js')) }}"></script>
</body>
</html>
