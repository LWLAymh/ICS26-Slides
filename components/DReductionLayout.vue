<script setup lang="ts">
import './pipelineClicksHmr'
</script>

<template><div class="dreduction-page"><slot /></div></template>

<style>
.dreduction-page { color:#0f172a; text-align:left; font-size:18px; line-height:1.55; }
.dreduction-page .dreduction-lead { margin:0 0 12px; font-size:20px; line-height:1.5; }
.dreduction-page .dreduction-shared { color:#475569; font-size:15px; line-height:1.55; margin-bottom:10px; }
.dreduction-page h3 { font-size:19px; line-height:1.4; font-weight:600; margin:0 0 8px; color:#b45309; }
.dreduction-page p { margin:7px 0; font-size:17px; line-height:1.5; }
.dreduction-page .dreduction-motivation { display:grid; grid-template-columns:1fr 1.1fr 1.15fr; gap:18px; align-items:start; }
.dreduction-page .dreduction-two-codes { display:grid; grid-template-columns:1fr 1fr; gap:24px; }
.dreduction-page .dreduction-three-codes { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; }
.dreduction-page .dreduction-code { min-width:0; border:1px solid #94a3b8; border-radius:4px; overflow:hidden; }
.dreduction-page .dreduction-code-name { font-size:17px; font-weight:600; color:#334155; background:#f1f5f9; padding:6px 10px; border-bottom:1px solid #94a3b8; }
.dreduction-page .dreduction-code pre { margin:0; padding:10px; font-size:14px; line-height:20px; border-radius:0; box-shadow:none; }
.dreduction-page .dreduction-code code { font-family:Consolas,monospace; font-size:14px; line-height:20px; }
.dreduction-page .dreduction-code .slidev-code-wrapper { margin:0; }
.dreduction-page .dreduction-code.group-tail .line:nth-child(n+4):nth-child(-n+6),
.dreduction-page .dreduction-code.group-body .line:nth-child(n+2):nth-child(-n+5),
.dreduction-page .dreduction-code.group-pair .line:nth-child(n+3):nth-child(-n+4) { background:#f59e0b25; box-shadow:-3px 0 #f59e0b; }
.dreduction-page .dreduction-interleaving { padding:3px 0 0 3px; }
.dreduction-page .dreduction-interleaving ol { font-size:16px; line-height:1.55; margin:4px 0 10px; padding-left:1.2em; }
.dreduction-page .dreduction-interleaving li { line-height:1.55; margin:6px 0; }
.dreduction-page .dreduction-interleaving p { font-size:16px; color:#b91c1c; }
.dreduction-page .dreduction-compare { display:grid; grid-template-columns:1fr 1fr; gap:28px; margin-top:12px; padding-top:9px; border-top:1px solid #94a3b8; }
.dreduction-page .dreduction-compare p { font-size:17px; margin-bottom:0; }
.dreduction-page .dreduction-takeaway { margin-top:10px; padding-top:7px; border-top:2px solid #f59e0b; font-size:18px; line-height:1.5; }
.dreduction-page .dreduction-definition-grid { display:grid; grid-template-columns:1fr 1fr; gap:32px; margin-top:24px; }
.dreduction-page .dreduction-order { border-top:1px solid #94a3b8; padding-top:12px; }
.dreduction-page .dreduction-actions { display:flex; align-items:center; gap:14px; min-height:80px; font:22px/1.4 Consolas,monospace; }
.dreduction-page .dreduction-actions b { padding:8px 12px; border:2px solid #f59e0b; font-weight:400; background:#fef3c7; color:#92400e; }
.dreduction-page .dreduction-actions span { color:#64748b; }
.dreduction-page .dreduction-actions .dreduction-whole { font-size:21px; }
.dreduction-page .dreduction-legend { color:#64748b; font-size:14px; line-height:1.5; margin-top:6px; }
.dreduction-page .dreduction-property { text-align:center; padding:19px 0 8px; font-size:18px; }
.dreduction-page .dreduction-property strong { display:block; margin-top:8px; font-size:29px; font-weight:500; color:#b45309; }
.dreduction-page .dreduction-reasons { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; margin-top:22px; }
.dreduction-page .dreduction-reasons p { font-size:17px; }
.dreduction-page .dreduction-progress { display:flex; justify-content:space-between; gap:16px; border-bottom:1px solid #94a3b8; padding-bottom:6px; margin:0 0 12px; font-size:16px; color:#64748b; }
.dreduction-page .dreduction-progress .active { color:#b45309; font-weight:600; }
.dreduction-page .dreduction-stage { min-height:310px; }
.dreduction-page .dreduction-proof { border-top:2px solid #f59e0b; padding-top:11px; margin-top:16px; }
.dreduction-page .dreduction-proof p { font-size:18px; line-height:1.6; }
.dreduction-page .dreduction-three-codes .dreduction-code { min-height:224px; }
.dreduction-slide h1 { margin-bottom:18px; }
html.dark .dreduction-page { color:#e5e7eb; }
html.dark .dreduction-page .dreduction-code-name { background:#1e293b; color:#e2e8f0; }
html.dark .dreduction-page .dreduction-code { border-color:#475569; }
html.dark .dreduction-page h3,html.dark .dreduction-page .dreduction-property strong,html.dark .dreduction-page .dreduction-progress .active { color:#fbbf24; }
html.dark .dreduction-page .dreduction-shared,html.dark .dreduction-page .dreduction-legend,html.dark .dreduction-page .dreduction-progress { color:#cbd5e1; }
html.dark .dreduction-page .dreduction-interleaving p { color:#fda4af; }
html.dark .dreduction-page .dreduction-actions span { color:#94a3b8; }
html.dark .dreduction-page .dreduction-actions b { background:#312819; color:#fbbf24; }
</style>
