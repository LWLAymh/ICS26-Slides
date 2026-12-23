<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import './pipelineClicksHmr'

const props = defineProps<{ step: number }>()
const expanded = computed(() => props.step >= 1 && props.step <= 5)
const source = ref<HTMLElement>()
const lines = ref<string[]>([])

// Use the slide's original disassembly, including continuation bytes.
onMounted(() => {
  const code = source.value!.querySelector('pre code')!
  const rows = Array.from(code.querySelectorAll('.line'), node => node.textContent ?? '')
  lines.value = rows.length ? rows : code.textContent!.trimEnd().split('\n')
})

const width = 392
const pitch = 21
const left = 39
const right = 505
const rows = computed(() => lines.value.slice(1).map((line, i) => {
  const [, address, bytes, instruction = ''] = line.trim().match(
    /^([\da-f]+):\s+((?:[\da-f]{2} )*[\da-f]{2})(?:\s+(.+))?$/,
  )!
  const target = instruction.match(/^j\w+\s+([\da-f]+)/)?.[1]
  return {
    address, bytes, instruction: instruction.replace(/\s+/, ' '), target,
    x: i < 18 ? left : right,
    y: 33 + (i % 18) * pitch,
  }
}))

const blocks = computed(() => {
  const starts = new Set(rows.value.map(r => r.target))
  const groups: { x: number, y: number, size: number }[] = []
  rows.value.forEach((r, i) => {
    const prev = rows.value[i - 1]
    if (!prev || prev.target || prev.instruction === 'ret' || starts.has(r.address))
      groups.push({ x: r.x, y: r.y, size: 0 })
    groups[groups.length - 1].size++
  })
  return groups
})

const arrows = computed(() => {
  const byAddress = new Map(rows.value.map(r => [r.address, r]))
  // Each lane is in the outer margin or in the gap between columns.
  const lanes: Record<string, number> = {
    '27e1': 23, '27e8': 7, '27ef': 445, '27f7': 483,
    '280c': 462, '2813': 462, '2823': 914,
  }
  const edges = rows.value.filter(r => r.target).map(r => ({
    from: r, to: byAddress.get(r.target!)!, lane: lanes[r.address], fallthrough: false,
  }))
  // je returns to the loop on equality. Only the fall-through reaches the call.
  if (props.step >= 4)
    edges.push({ from: byAddress.get('280c')!, to: byAddress.get('280e')!, lane: 914, fallthrough: true })
  return edges.map(({ from, to, lane, fallthrough }) => {
    const start = from.x + (lane < from.x ? 0 : width)
    const end = to.x + (lane < to.x ? 0 : width)
    const dx = lane < to.x ? 1 : -1
    const danger = props.step >= 4 && to.instruction.includes('explode_bomb')
    return {
      key: from.address + to.address, danger, fallthrough, equal: from.address === '280c' && !fallthrough,
      x: start, y: from.y, end, tip: to.y, dx,
      // Leave a gap where the two independent jumps in the left margin cross.
      path: from.address === '27e8'
        ? `M${start} ${from.y} H27 M19 ${from.y} H${lane} V${to.y} H${end - dx * 5}`
        : `M${start} ${from.y} H${lane} V${to.y} H${end - dx * 5}`,
      back: to.address < from.address,
    }
  })
})

function tone(address: string) {
  if (props.step >= 4 && ['27e1', '27ea', '280e'].includes(address)) return 'danger'
  if (props.step >= 5 && ['27dd', '2809'].includes(address)) return 'test'
  return ''
}
</script>

<template>
  <div v-show="!expanded" ref="source"><slot /></div>
  <svg v-if="expanded" viewBox="0 0 936 408" class="phase-flow" role="img" aria-label="phase_2 反汇编及控制流">
    <rect v-for="x in [left, right]" :key="x" :x="x" y="21" :width="width" :height="x === left ? 381 : 360" rx="5" class="base" />
    <text :x="left + 6" y="10" class="heading">{{ lines[0] }}</text>
    <g v-if="step >= 3" class="appear">
      <rect v-for="(block, i) in blocks" :key="block.y + block.x"
        :x="block.x" :y="block.y - pitch / 2 + 1" :width="width" :height="block.size * pitch - 2"
        rx="4" :class="i % 2 ? 'odd' : 'even'" />
    </g>
    <g v-for="row in rows" :key="row.address" :transform="`translate(${row.x} ${row.y})`" :class="tone(row.address)">
      <rect v-if="tone(row.address)" class="mark appear" x="1" y="-9.5" :width="width - 2" height="19" rx="3" />
      <text x="7" class="address">{{ row.address }}:</text>
      <text x="51" class="bytes">{{ row.bytes }}</text>
      <text x="175" class="instruction" :class="{ branch: step >= 2 && row.target }"
        :textLength="row.instruction.length > 27 ? 210 : undefined" lengthAdjust="spacingAndGlyphs">{{ row.instruction }}</text>
    </g>
    <g v-if="step >= 2" class="appear">
      <g v-for="edge in arrows" :key="edge.key" class="arrow" :class="{ danger: edge.danger, back: edge.back }">
        <path :d="edge.path" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
        <circle :cx="edge.x" :cy="edge.y" r="2.4" fill="currentColor" />
        <path :transform="`translate(${edge.end} ${edge.tip}) scale(${edge.dx} 1)`" d="M0 0 L-7 -4 V4 Z" fill="currentColor" />
        <text v-if="step >= 4 && edge.equal" :x="edge.x - 18" :y="edge.y - 8">=</text>
        <text v-if="edge.fallthrough" x="918" :y="edge.y + 11">≠</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.phase-flow {
  --ink: #182638;
  --sub: #536478;
  --jump: #965000;
  --blue: #12669b;
  --bad: #b51b2a;
  --good: #087445;
  display: block;
  width: calc(100% + 70px);
  max-width: none;
  margin: 2px -35px 0;
  color: var(--ink);
  font: 13.5px Consolas, monospace;
}
:global(.dark .phase-flow) {
  --ink: #edf1f7;
  --sub: #acbbce;
  --jump: #ffc05e;
  --blue: #7dd3fc;
  --bad: #ff8484;
  --good: #86efac;
}
text { dominant-baseline: central; fill: currentColor; }
.heading { font-weight: bold; }
.base { fill: var(--ink); fill-opacity: .045; }
.odd, .even { fill: var(--blue); stroke: var(--blue); stroke-opacity: .6; fill-opacity: .1; }
.odd { fill-opacity: .025; }
.bytes { font-size: 10.5px; color: var(--sub); }
.address { font-size: 12.5px; color: var(--sub); }
.branch, .arrow { color: var(--jump); }
.back { color: var(--blue); }
.danger { color: var(--bad); }
.test { color: var(--good); }
.danger text, .test text { color: inherit; font-weight: bold; }
.mark { fill: currentColor; fill-opacity: .17; }
.appear { animation: show-flow .22s ease-out; }
@keyframes show-flow { from { opacity: 0; } to { opacity: 1; } }
</style>
