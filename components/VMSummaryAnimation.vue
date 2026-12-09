<script setup lang="ts">
import { computed } from 'vue'
import { buildVMScene, vmSummaries, type VMTopic } from './vmSummaryScenarios'
import './pipelineClicksHmr'

const props = defineProps<{ topic: VMTopic; step: number }>()
const summary = computed(() => vmSummaries[props.topic])
const last = computed(() => summary.value.frames.length - 1)
const current = computed(() => Math.max(0, Math.min(last.value, Number(props.step) || 0)))
const scene = computed(() => buildVMScene(props.topic, current.value))
const caption = computed(() => summary.value.frames[current.value])
const marker = computed(() => 'vm-summary-arrow-' + props.topic)
</script>

<template>
  <div class="vm-summary" :data-topic="topic" :data-step="current" :data-last="last">
    <div class="context">
      <span>{{ summary.context }}</span><span class="step">{{ current }} / {{ last }}</span>
    </div>
    <svg viewBox="0 0 900 300" class="diagram" role="img" :aria-label="caption.join('。')">
      <defs>
        <marker :id="marker" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill="context-stroke" />
        </marker>
      </defs>
      <g v-for="(a, i) in scene.arrows" :key="'a' + i" class="connection" :class="{ active: a.active }">
        <path :d="a.d" :marker-end="'url(#' + marker + ')'" />
        <text v-if="a.label" :x="a.x" :y="a.y" class="arrow-label">{{ a.label }}</text>
      </g>
      <g v-for="b in scene.boxes" :key="b.id" :data-node="b.id" class="node" :class="[b.tone, { active: b.active }]">
        <rect :x="b.x" :y="b.y" :width="b.w" :height="b.h" rx="5" />
        <text :x="b.x + b.w / 2" :y="b.y + b.h / 2 - b.lines.length * 11 + 7" class="node-title" :style="{ fontSize: b.size + 'px' }">{{ b.title }}</text>
        <text v-for="(line, i) in b.lines" :key="i" :x="b.x + b.w / 2" :y="b.y + b.h / 2 - b.lines.length * 11 + 7 + 22 * (i + 1)" class="node-detail">{{ line }}</text>
      </g>
      <text v-for="(t, i) in scene.texts" :key="'t' + i" class="annotation" :class="{ active: t.active }" :x="t.x" :y="t.y" :text-anchor="t.anchor" :style="{ fontSize: t.size + 'px' }">{{ t.text }}</text>
    </svg>
    <div class="caption" aria-live="polite">
      <strong>{{ caption[0] }}</strong>
      <p>{{ caption[1] }}</p>
    </div>
  </div>
</template>

<style scoped>
.vm-summary { width: 100%; text-align: left; }
.context { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 15px; color: #64748b; line-height: 1.5; margin: 0 0 8px; }
.step { color: #fbbf24; white-space: nowrap; font-family: Consolas, monospace; }
.diagram { display: block; width: 100%; background: #fff; border-radius: 5px; }
.node rect { fill: #e0f2fe; stroke: #64748b; stroke-width: 1.7; }
.node.green rect { fill: #dcfce7; stroke: #4d7c5d; }
.node.muted rect { fill: #f1f5f9; stroke: #94a3b8; }
.node.active rect { fill: #fff0cd; stroke: #f59e0b; stroke-width: 3; }
.node-title, .node-detail { fill: #0f172a; text-anchor: middle; font-family: Consolas, Arial, "华文中宋", sans-serif; }
.node-title { font-weight: 600; }
.node-detail { font-size: 17px; }
.connection path { fill: none; stroke: #64748b; stroke-width: 2; }
.connection.active path { stroke: #d97706; stroke-width: 2.5; }
.arrow-label { fill: #475569; text-anchor: middle; font: 16px Consolas, Arial, "华文中宋", sans-serif; }
.connection.active .arrow-label { fill: #b45309; }
.annotation { fill: #334155; font-family: Consolas, Arial, "华文中宋", sans-serif; }
.annotation.active { fill: #b45309; font-weight: 600; }
.caption { margin-top: 12px; border-top: 2px solid #f59e0b; padding-top: 9px; min-height: 83px; }
.caption strong { display: block; color: #b45309; font-size: 22px; line-height: 1.4; }
.caption p { color: inherit; font-size: 18px; line-height: 1.55; margin: 6px 0 0; }
</style>

<style>
html.dark .vm-summary .context { color: #cbd5e1; }
html.dark .vm-summary .caption strong { color: #fbbf24; }
</style>
