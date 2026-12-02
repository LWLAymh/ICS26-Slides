<script setup lang="ts">
import { computed } from 'vue'
import './pipelineClicksHmr'

const props = withDefaults(defineProps<{ step: number; mode?: 'assignment' | 'counting' }>(), { mode: 'assignment' })
const counting = computed(() => props.mode === 'counting')
const current = computed(() => Math.max(0, Math.min(counting.value ? 5 : 3, props.step)))
const lines = computed(() => [
  'Node p = null, q = null;',
  'p = new Node();  // 对象 A',
  'q = new Node();  // 对象 B',
  'q = p;',
  ...(counting.value ? ['q = null;', 'p = null;'] : []),
])
const pTarget = computed(() => current.value >= 1 && !(counting.value && current.value >= 5) ? 'A' : null)
const qTarget = computed(() => current.value < 2 || (counting.value && current.value >= 4) ? null : current.value === 2 ? 'B' : 'A')
const objects = computed(() => ['A', 'B'].map((id, i) => ({
  id, y: i ? 185 : 40,
  visible: current.value >= i + 1,
  count: Number(pTarget.value === id) + Number(qTarget.value === id),
  state: counting.value && current.value >= (i ? 3 : 5) ? 'released' : !counting.value && id === 'B' && current.value >= 3 ? 'garbage' : 'live',
})))
const captions = computed(() => [
  ['尚未分配对象', 'p、q 都是空引用；图中还没有堆对象。'],
  ['p 指向新对象 A', counting.value ? 'A 有一条强引用，rc = 1。' : '根引用 p 使对象 A 可达。'],
  ['q 指向新对象 B', counting.value ? 'A、B 各有一条强引用，rc 都为 1。' : 'A、B 都可从根集到达。'],
  ['执行 q = p', counting.value ? 'A 的 rc 从 1 变为 2；B 的 rc 从 1 变为 0，立即释放 B。' : 'q 改为指向 A。B 失去最后一条根引用，变成不可达对象，等待回收。'],
  ['执行 q = null', 'A 失去 q 的引用，rc 从 2 变为 1；p 仍指向 A。'],
  ['执行 p = null', 'A 的 rc 变为 0，释放 A；此时两个对象的空间都已回收。'],
][current.value])
const marker = computed(() => `gc-reference-arrow-${props.mode}`)
</script>

<template>
  <div class="gc-reference-demo" :data-step="current" :data-mode="mode">
    <div class="demo-columns">
      <div>
        <div class="panel-title">代码（类 Java 伪代码）</div>
        <pre><code><span v-for="(line, i) in lines" :key="i" class="code-line" :class="{ current: i === current }"><span class="line-number">{{ i + 1 }}</span>{{ line }}</span></code></pre>
        <div class="code-note">p、q 是根引用；A、B 是堆上的对象。</div>
        <div v-if="counting" class="code-note">rc 统计强引用。对象归零时，释放它，并递减其成员引用所指对象的计数。</div>
        <div v-else class="code-note">引用赋值改变指向关系，不会复制对象 A。</div>
      </div>
      <div>
        <div class="panel-title">{{ counting ? '强引用与计数' : '根引用与堆对象' }}</div>
        <svg viewBox="0 0 500 285" class="object-graph" role="img" :aria-label="captions[1]">
          <defs><marker :id="marker" markerWidth="9" markerHeight="9" refX="8" refY="4" orient="auto"><path d="M0 0 L9 4 L0 8Z" fill="#334155" /></marker></defs>
          <text x="70" y="30" class="small-label">Roots</text>
          <rect x="20" y="55" width="100" height="42" rx="4" class="root" />
          <rect x="20" y="200" width="100" height="42" rx="4" class="root" />
          <text x="70" y="82" class="root-label">{{ pTarget ? 'p' : 'p = null' }}</text>
          <text x="70" y="227" class="root-label">{{ qTarget ? 'q' : 'q = null' }}</text>
          <path v-if="pTarget" d="M121 76 H288" class="reference" :marker-end="`url(#${marker})`" />
          <path v-if="qTarget" :d="qTarget === 'B' ? 'M121 221 H288' : 'M121 221 C210 221 210 100 288 100'" class="reference" :marker-end="`url(#${marker})`" />
          <template v-for="object in objects" :key="object.id">
            <g v-if="object.visible" :class="object.state" :data-object="object.id" :data-count="object.count" :data-state="object.state">
              <rect x="290" :y="object.y" width="165" height="74" rx="4" class="heap-object" />
              <text x="372" :y="object.y + 30" class="object-label">{{ object.id }}</text>
              <text x="372" :y="object.y + 57" class="object-state">{{ counting ? `rc = ${object.count}` : object.state === 'garbage' ? '不可达，等待回收' : '可达' }}{{ object.state === 'released' ? ' · 已释放' : '' }}</text>
            </g>
          </template>
        </svg>
      </div>
    </div>
    <div class="caption" aria-live="polite"><strong>{{ current }} / {{ counting ? 5 : 3 }} · {{ captions[0] }}</strong><div>{{ captions[1] }}</div></div>
  </div>
</template>

<style scoped>
.demo-columns { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
.panel-title { font-size: 20px; margin-bottom: 10px; }
pre { padding: 9px 0; margin: 0; background: #1b1b1b; border-radius: 4px; }
.code-line { display: block; padding: 3px 8px; font: 14px/22px Consolas, monospace; white-space: pre; color: #e2e8f0; }
.code-line.current { background: #f59e0b30; box-shadow: inset 3px 0 #f59e0b; }
.line-number { display: inline-block; width: 17px; margin-right: 10px; color: #94a3b8; }
.code-note { font-size: 16px; line-height: 1.5; margin-top: 8px; }
.object-graph { width: 100%; background: white; border-radius: 4px; }
.root { fill: #dbeafe; stroke: #334155; stroke-width: 2; }
.root-label, .object-label, .object-state, .small-label { font-family: Consolas, Arial, sans-serif; text-anchor: middle; fill: #0f172a; }
.root-label { font-size: 17px; }
.small-label { font-size: 18px; }
.reference { fill: none; stroke: #334155; stroke-width: 2.5; }
.heap-object { fill: #dcfce7; stroke: #166534; stroke-width: 2; }
.object-label { font-size: 24px; }
.object-state { font-size: 14px; }
.garbage .heap-object { fill: #fff1f2; stroke: #dc2626; stroke-dasharray: 6 4; }
.garbage .object-state { fill: #b91c1c; }
.released .heap-object { fill: #f1f5f9; stroke: #94a3b8; stroke-dasharray: 6 4; }
.released .object-label, .released .object-state { fill: #64748b; }
.caption { margin-top: 16px; border-top: 2px solid #f59e0b; padding-top: 9px; font-size: 17px; line-height: 1.5; }
.caption strong { color: #fbbf24; font-size: 19px; }
.caption div { margin-top: 5px; }
</style>
