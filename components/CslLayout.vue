<template>
  <div class="csl-page"><slot /></div>
</template>

<style>
.csl-slide h1 { margin-bottom: 16px; }
.csl-page { font-size: 17px; line-height: 1.5; color: #0f172a; }
.csl-page p { margin: 8px 0; line-height: 1.55; font-size: inherit; }
.csl-page h3 { margin: 0 0 8px; font-size: 19px; line-height: 1.45; font-weight: 600; color: #b45309; }
.csl-page .katex-display { margin: 12px 0; }
.csl-page .katex { font-size: 1.12em; }
.csl-page .csl-columns, .csl-page .csl-rules { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 18px 30px; margin: 16px 0; }
.csl-page .csl-proof, .csl-page .csl-rules > div { border-top: 1px solid #94a3b8; padding-top: 10px; }
.csl-page .csl-rules p { font-size: 16px; margin: 0; }
.csl-page .csl-rules .katex-display { margin: 14px 0; }
.csl-page .csl-example { border-left: 3px solid #f59e0b; padding: 6px 14px; margin: 12px 0; background: #f59e0b12; font-size: 18px; }
.csl-page .csl-example p, .csl-page .csl-lock p { margin: 0; }
.csl-page .csl-note { color: #475569; font-size: 15px; }
.csl-page .csl-lock { display: grid; grid-template-columns: 40% 1fr; gap: 6px 10px; align-items: center; }
.csl-page .csl-columns pre { border: 1px solid #94a3b8; border-radius: 4px; margin: 0; padding: 10px; }
.csl-page .csl-columns pre code { font: 16px/1.45 Consolas, monospace; }
html.dark .csl-page { color: #e5e7eb; }
html.dark .csl-page h3 { color: #fbbf24; }
html.dark .csl-page .csl-note { color: #cbd5e1; }
html.dark .csl-page .csl-proof, html.dark .csl-page .csl-rules > div,
html.dark .csl-page .csl-columns pre { border-color: #475569; }
</style>
