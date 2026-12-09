<script setup lang="ts">
import type { NetworkJourney } from './networkJourneyScenarios'
defineProps<{ mode: NetworkJourney; step: number }>()
</script>

<template>
  <div class="journey-lesson">
    <div class="journey-explanation"><slot /></div>
    <aside class="journey-demo">
      <h2>报文封装与解封装</h2>
      <p class="journey-demo-hint">{{ mode === 'http' ? '点击演示 TCP 建连后的 HTTP 请求' : '点击演示一份请求如何逐层传送' }}</p>
      <NetworkJourneyAnimation :mode="mode" :step="step" @click.stop="$nav.next()" />
    </aside>
  </div>
</template>

<style>
.journey-lesson { display:grid; grid-template-columns:1.1fr 1fr; gap:28px; text-align:left; align-items:start; }
.journey-explanation { font-size:17px; line-height:1.55; }
.journey-explanation p { margin:0 0 13px; }
.journey-explanation ol { margin:0 0 14px; padding-left:1.35em; }
.journey-lesson .journey-explanation li { margin:0 0 9px; padding-left:2px; line-height:1.5; }
.journey-explanation code { font-size:.92em; overflow-wrap:anywhere; }
.journey-protocol { border-top:1px solid #94a3b8; padding-top:9px; margin-top:12px; font-size:15px; line-height:1.65; color:#475569; }
.journey-result { margin-top:12px; font-size:17px; line-height:1.5; color:#b45309; }
.journey-demo { padding-top:2px; }
.journey-lesson .journey-demo h2 { font-size:20px; font-weight:600; line-height:1.4; padding:0; margin:0 0 7px; color:#b45309; }
.journey-lesson .journey-demo-hint { font-size:14px; line-height:1.5; margin:0 0 9px; color:#64748b; }
.journey-demo .stack-context { font-size:12px; margin-bottom:7px; justify-content:flex-end; }
.journey-demo .stack-context>span:first-child { display:none; }
.journey-demo .stack-caption { margin-top:11px; padding-top:9px; }
.journey-demo .stack-caption strong { font-size:17px; line-height:1.5; }
.journey-demo .stack-caption p { font-size:15px; line-height:1.6; }
html.dark .journey-protocol,html.dark .journey-demo-hint { color:#cbd5e1; }
html.dark .journey-result,html.dark .journey-demo h2 { color:#fbbf24; }
</style>
