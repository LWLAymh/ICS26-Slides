<script setup lang="ts">
import { computed } from 'vue'
import { buildNetworkJourney, networkJourneys, type NetworkJourney } from './networkJourneyScenarios'
import './pipelineClicksHmr'
const props=defineProps<{mode:NetworkJourney;step:number}>()
const lesson=computed(()=>networkJourneys[props.mode])
const current=computed(()=>Math.max(0,Math.min(10,Number(props.step)||0)))
const scene=computed(()=>buildNetworkJourney(props.mode,current.value))
const caption=computed(()=>lesson.value.frames[current.value])
const marker=computed(()=>'stack-arrow-'+props.mode)
const columns=computed(()=>[
  {key:'sender',x:20,center:215,title:lesson.value.sender,rows:scene.value.sender},
  {key:'receiver',x:490,center:685,title:lesson.value.receiver,rows:scene.value.receiver},
])
</script>
<template>
  <div class="network-journey vertical-stacks" :data-mode="mode" :data-step="current" data-last="10">
    <div class="stack-context"><span>{{ lesson.context }}</span><span>{{ current }} / 10</span></div>
    <svg viewBox="0 0 900 320" class="stack-diagram" role="img" :aria-label="caption.join('。')">
      <defs><marker :id="marker" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="context-stroke" /></marker></defs>
      <g v-for="column in columns" :key="column.key" :data-side="column.key">
        <text :x="column.center" y="23" class="stack-party">{{ column.title }}</text>
        <g v-for="row in column.rows" :key="row.index" class="stack-row" :class="[column.key,{active:row.active,reached:row.reached}]" :data-layer="row.index" :data-reached="row.reached">
          <rect :x="column.x" :y="row.y" width="390" height="44" rx="6" class="stack-layer-bg" />
          <text :x="column.x+12" :y="row.y+18" class="stack-layer-name">{{ row.name }}</text>
          <text :x="column.x+12" :y="row.y+35" class="stack-protocol">{{ row.protocol }}</text>
          <g v-if="row.reached">
            <rect v-if="row.payload" :x="row.payload.x-1" :y="row.y+15" :width="row.payload.w+2" height="25" rx="2" class="payload-outline" />
            <text v-if="row.headerX!==undefined" :x="row.headerX+22" :y="row.y+12" class="packet-role">包头</text>
            <text v-if="row.payload" :x="row.payload.x+row.payload.w/2" :y="row.y+12" class="packet-role">载荷</text>
            <text v-if="row.index===0" :x="row.parts[0].x+45" :y="row.y+12" class="packet-role">应用报文</text>
            <g v-for="(part,i) in row.parts" :key="i" class="packet-part" :class="[part.kind,{removed:part.removed,fresh:part.fresh}]" :data-part="part.kind" :data-removed="part.removed">
              <rect :x="part.x+1" :y="row.y+16" :width="part.w-2" height="23" rx="2" />
              <text :x="part.x+part.w/2" :y="row.y+32">{{ part.label }}</text>
              <path v-if="part.removed" :d="'M'+(part.x+4)+' '+(row.y+35)+' L'+(part.x+part.w-4)+' '+(row.y+19)" class="removed-mark" />
            </g>
          </g>
        </g>
        <path v-for="i in 4" :key="'arrow'+i" class="stack-arrow" :class="{active:column.key==='sender'?scene.sending===i:scene.receiving===i-1}"
          :d="column.key==='sender'?'M'+column.center+' '+(84+(i-1)*52)+' V'+(91+(i-1)*52):'M'+column.center+' '+(92+(i-1)*52)+' V'+(85+(i-1)*52)"
          :marker-end="'url(#'+marker+')'" />
      </g>
      <path class="stack-wire" :class="{active:scene.crossing}" d="M215 292 V312 H685 V295" :marker-end="'url(#'+marker+')'" />
      <text x="450" y="304" class="wire-label">物理链路 / 中间网络</text>
      <circle v-if="scene.crossing" cx="450" cy="312" r="4" class="signal-dot" />
    </svg>
    <div class="stack-caption" aria-live="polite"><strong>{{ caption[0] }}</strong><p>{{ caption[1] }}</p></div>
  </div>
</template>
<style scoped>
.vertical-stacks { text-align:left; }
.stack-context { display:flex; justify-content:space-between; gap:14px; font-size:15px; line-height:1.5; margin-bottom:9px; color:#64748b; }
.stack-context>span:last-child { white-space:nowrap; color:#b45309; font-family:Consolas,monospace; }
.stack-diagram { display:block; width:100%; background:white; border-radius:6px; }
.stack-party { fill:#0f172a; text-anchor:middle; font:600 19px Consolas,"华文中宋",sans-serif; }
.stack-layer-bg { fill:#f5fbff; stroke:#94c7da; stroke-width:1.5; }
.receiver .stack-layer-bg { fill:#f3fbf6; stroke:#9ac8ad; }
.stack-row.active .stack-layer-bg { fill:#fff8e8; stroke:#f59e0b; stroke-width:2.5; }
.stack-layer-name { fill:#0f172a; font:600 16px Consolas,"华文中宋",sans-serif; }
.stack-protocol { fill:#475569; font:12px Consolas,"华文中宋",sans-serif; }
.packet-role { fill:#64748b; text-anchor:middle; font:10px Consolas,"华文中宋",sans-serif; }
.payload-outline { fill:none; stroke:#93b4d9; stroke-width:1; }
.packet-part rect { stroke:#64748b; stroke-width:1; }
.packet-part.transport rect { fill:#ede9fe; }
.packet-part.network rect { fill:#fef3c7; }
.packet-part.link rect { fill:#dcfce7; }
.packet-part.data rect { fill:#dbeafe; }
.packet-part.bits rect { fill:#e2e8f0; }
.packet-part text { fill:#0f172a; text-anchor:middle; font:13px Consolas,"华文中宋",sans-serif; }
.packet-part.data text { font-weight:600; font-size:15px; }
.packet-part.fresh rect { stroke:#d97706; stroke-width:2; }
.packet-part.removed rect { fill:#fff1f2; stroke:#be7180; stroke-dasharray:3 2; }
.packet-part.removed text { opacity:.4; }
.removed-mark { fill:none; stroke:#dc2626; stroke-width:1.5; }
.stack-arrow { fill:none; stroke:#94a3b8; stroke-width:1.4; }
.stack-arrow.active { stroke:#d97706; stroke-width:1.8; }
.stack-wire { fill:none; stroke:#94a3b8; stroke-width:2; }
.stack-wire.active { stroke:#d97706; }
.wire-label { text-anchor:middle; fill:#475569; paint-order:stroke; stroke:white; stroke-width:4px; font:12px Consolas,"华文中宋",sans-serif; }
.signal-dot { fill:#d97706; }
.stack-caption { border-top:2px solid #f59e0b; padding-top:9px; margin-top:12px; }
.stack-caption strong { display:block; color:#b45309; font-size:22px; line-height:1.4; }
.stack-caption p { margin:6px 0 0; font-size:18px; line-height:1.5; }
</style>
<style>
html.dark .vertical-stacks .stack-context { color:#cbd5e1; }
html.dark .vertical-stacks .stack-context>span:last-child,html.dark .vertical-stacks .stack-caption strong { color:#fbbf24; }
</style>
