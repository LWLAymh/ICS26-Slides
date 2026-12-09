<script setup lang="ts">
import { computed } from 'vue'
import { buildCryptoDiagram, cryptoDiagrams, type CryptoMode } from './cryptoScenarios'
const props = defineProps<{ mode: CryptoMode }>()
const lesson = computed(() => cryptoDiagrams[props.mode])
const scene = computed(() => buildCryptoDiagram(props.mode))
const caption = computed(() => lesson.value.caption)
const message = computed(() => lesson.value.message)
const marker = computed(() => 'crypto-diagram-arrow-' + props.mode)
</script>

<template>
  <div class="crypto-diagram-panel" :data-mode="mode">
    <div class="crypto-context">{{ lesson.context }}</div>
    <div v-if="message" class="crypto-message"><code>{{ message }}</code></div>
    <svg viewBox="0 0 900 300" class="crypto-diagram" role="img" :aria-label="caption.join('。')">
      <defs><marker :id="marker" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="context-stroke" /></marker></defs>
      <line v-for="(l,i) in scene.lifelines" :key="'life'+i" class="crypto-lifeline" :x1="l.x" :x2="l.x" :y1="l.y1" :y2="l.y2" />
      <g v-for="(a,i) in scene.arrows" :key="'a'+i" class="crypto-link" :class="{ active:a.active }">
        <path :d="a.d" :marker-end="'url(#'+marker+')'" />
        <text v-if="a.label" :x="a.x" :y="a.y">{{ a.label }}</text>
      </g>
      <g v-for="b in scene.boxes" :key="b.id" class="crypto-node" :class="[b.tone,{active:b.active}]" :data-node="b.id">
        <rect :x="b.x" :y="b.y" :width="b.w" :height="b.h" rx="5" />
        <text class="crypto-node-title" :x="b.x+b.w/2" :y="b.y+b.h/2-b.lines.length*11+7" :style="{fontSize:b.size+'px'}">{{ b.title }}</text>
        <text v-for="(line,i) in b.lines" :key="i" class="crypto-node-line" :x="b.x+b.w/2" :y="b.y+b.h/2-b.lines.length*11+7+(i+1)*22">{{ line }}</text>
      </g>
    </svg>
    <div class="crypto-caption" aria-live="polite"><strong>{{ caption[0] }}</strong><p>{{ caption[1] }}</p></div>
  </div>
</template>

<style scoped>
.crypto-diagram-panel { text-align:left; width:100%; }
.crypto-context { display:flex; justify-content:space-between; gap:16px; color:#64748b; font-size:15px; line-height:1.5; margin:0 0 8px; }
.crypto-message { font:16px/1.5 Consolas,monospace; margin:0 0 9px; color:inherit; }
.crypto-message code { background:transparent; padding:0; white-space:pre-wrap; }
.crypto-lifeline { stroke:#b8c4d3; stroke-width:1.5; stroke-dasharray:5 5; }
.crypto-diagram { display:block; width:100%; background:white; border-radius:5px; }
.crypto-node rect { fill:#e0f2fe; stroke:#64748b; stroke-width:1.7; }
.crypto-node.green rect { fill:#dcfce7; stroke:#4d7c5d; }
.crypto-node.red rect { fill:#fff1f2; stroke:#be7180; }
.crypto-node.muted rect { fill:#f1f5f9; stroke:#94a3b8; }
.crypto-node.active rect { fill:#fff0cd; stroke:#f59e0b; stroke-width:3; }
.crypto-node.red.active rect { fill:#ffe4e6; stroke:#dc2626; }
.crypto-node text { fill:#0f172a; text-anchor:middle; font-family:Consolas,Arial,"华文中宋",sans-serif; }
.crypto-node-title { font-weight:600; }
.crypto-node-line { font-size:17px; }
.crypto-link path { fill:none; stroke:#64748b; stroke-width:2; }
.crypto-link.active path { stroke:#d97706; stroke-width:2.5; }
.crypto-link.active text { fill:#b45309; }
.crypto-link text { paint-order:stroke; stroke:#fff; stroke-width:5px; stroke-linejoin:round; fill:#475569; text-anchor:middle; font:17px Consolas,Arial,"华文中宋",sans-serif; }
.crypto-caption { border-top:2px solid #f59e0b; padding-top:9px; margin-top:12px; min-height:83px; }
.crypto-caption strong { display:block; color:#b45309; font-size:22px; line-height:1.4; }
.crypto-caption p { margin:6px 0 0; font-size:18px; line-height:1.55; }
</style>
<style>
html.dark .crypto-diagram-panel .crypto-context { color:#cbd5e1; }
html.dark .crypto-diagram-panel .crypto-caption strong { color:#fbbf24; }
</style>
