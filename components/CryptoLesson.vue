<template><div class="crypto-content"><slot /></div></template>
<style>
.crypto-content { font-size:20px; line-height:1.65; text-align:left; }
.crypto-content .crypto-cols { display:grid; grid-template-columns:1fr 1fr; gap:32px; }
.crypto-content h2, .crypto-content h3 { font-size:24px; font-weight:600; margin:0 0 14px; color:#b45309; }
.crypto-content p { margin:10px 0; }
.crypto-content ul, .crypto-content ol { margin:10px 0; }
.crypto-content li { margin:8px 0; }
.crypto-content table { width:100%; font-size:19px; line-height:1.55; }
.crypto-content th, .crypto-content td { padding:10px 12px; }
.crypto-content .crypto-formula { margin:18px 0; font-size:25px; text-align:center; }
.crypto-content .crypto-takeaway { border-top:2px solid #f59e0b; margin-top:22px; padding-top:12px; font-size:21px; }
.crypto-content .crypto-small { font-size:17px; line-height:1.6; color:#64748b; }
.crypto-content .crypto-flow { display:flex; align-items:center; gap:15px; margin:20px 0; flex-wrap:wrap; font-size:22px; }
.crypto-content .crypto-symbol { color:#d97706; font-weight:600; }
.crypto-content .crypto-spaced { margin-top:25px; }
html.dark .crypto-content h2, html.dark .crypto-content h3 { color:#fbbf24; }
html.dark .crypto-content .crypto-small { color:#cbd5e1; }
.crypto-content .crypto-compact-table table { font-size:18px; line-height:1.45; }
.crypto-content .crypto-compact-table th, .crypto-content .crypto-compact-table td { padding:6px 10px; }
</style>
