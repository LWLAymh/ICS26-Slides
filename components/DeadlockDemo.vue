<script setup lang="ts">
import { computed } from 'vue'
import './pipelineClicksHmr'
const props = defineProps<{ step: number }>()
type Lock = 'a' | 'b' | 'c'
const program: string[][] = [
  ['P(a);', 'P(b);', 'V(b);', 'P(c);', 'V(c);', 'V(a);'],
  ['P(c);', 'P(b);', 'V(b);', 'V(c);', 'P(a);', 'V(a);'],
  ['P(c);', 'V(c);', 'P(b);', 'P(a);', 'V(a);', 'V(b);'],
]
const schedule = [
  [0, 0], [0, 1], [0, 2], [2, 0], [2, 1],
  [2, 2], [1, 0], [0, 3], [1, 1], [2, 3],
]
const descriptions = [
  ['初始状态', '三把锁都空闲，三个线程都从各自第一条语句开始。'],
  ['线程 1：P(a) 成功', '线程 1 持有 a，a 变为 0。'],
  ['线程 1：P(b) 成功', '线程 1 同时持有 a、b。'],
  ['线程 1：V(b) 释放 b', '线程 1 仍持有 a，b 又可被其他线程获取。'],
  ['线程 3：P(c) 成功', '线程 3 暂时持有 c。'],
  ['线程 3：V(c) 释放 c', '线程 3 尚未申请 a，先把 c 释放。'],
  ['线程 3：P(b) 成功', '线程 3 持有 b，线程 1 仍持有 a。'],
  ['线程 2：P(c) 成功', '此时线程 1 持有 a，线程 2 持有 c，线程 3 持有 b。'],
  ['线程 1 卡在 P(c)', 'c 在线程 2 手中。线程 1 阻塞，仍然持有 a。'],
  ['线程 2 卡在 P(b)', 'b 在线程 3 手中。线程 2 也阻塞，仍然持有 c。'],
  ['线程 3 卡在 P(a)：死锁', '循环等待：线程 1 → 线程 2 → 线程 3 → 线程 1。三者都无法执行后面的 V。'],
]
const current = computed(() => Math.max(0, Math.min(10, Number(props.step) || 0)))
const state = computed(() => {
  const available: Record<Lock, number> = { a: 1, b: 1, c: 1 }
  const threads = program.map(() => ({ pc: 0, held: [] as Lock[], waiting: '' as Lock | '', done: {} as Record<number, number> }))
  for (let i = 0; i < current.value; i++) {
    const [tid, row] = schedule[i]
    const thread = threads[tid]
    const op = program[tid][row]
    const lock = op[2] as Lock
    if (op[0] === 'P') {
      if (!available[lock]) { thread.waiting = lock; continue }
      available[lock] = 0
      thread.held.push(lock)
    } else {
      available[lock] = 1
      thread.held = thread.held.filter(x => x !== lock)
    }
    thread.done[row] = i + 1
    thread.pc = row + 1
  }
  return { available, threads, latest: schedule[current.value - 1] }
})
const caption = computed(() => descriptions[current.value])
</script>

<template>
  <div class="deadlock-demo" :data-step="current" :data-locks="Object.values(state.available).join(',')" @click.stop="$nav.next()">
    <div class="deadlock-state"><span>构造执行顺序：{{ current }} / 10</span><span>锁状态 (a, b, c) = ({{ state.available.a }}, {{ state.available.b }}, {{ state.available.c }})</span></div>
    <table class="deadlock-program">
      <thead><tr><th v-for="(thread, tid) in state.threads" :key="tid">
        <div>线程 {{ tid + 1 }}</div>
        <small :class="{ waiting: thread.waiting }">{{ thread.held.length ? '持有 ' + thread.held.join('、') : '未持有锁' }}{{ thread.waiting ? '，等待 ' + thread.waiting : '' }}</small>
      </th></tr></thead>
      <tbody><tr v-for="row in 6" :key="row">
        <td v-for="(thread, tid) in state.threads" :key="tid" :data-thread="tid + 1" :data-row="row" :data-blocked="Boolean(thread.waiting && thread.pc === row - 1)"
          :class="{ done: thread.done[row - 1], stopped: thread.waiting && thread.pc === row - 1, next: !thread.waiting && thread.pc === row - 1, latest: state.latest?.[0] === tid && state.latest?.[1] === row - 1 }">
          <span class="deadlock-line">{{ row }}</span><code>{{ program[tid][row - 1] }}</code>
          <span v-if="thread.waiting && thread.pc === row - 1" class="deadlock-stop">← 阻塞，等 {{ thread.waiting }}</span>
          <span v-else-if="!thread.waiting && thread.pc === row - 1" class="deadlock-next">← 下一步</span>
          <span v-else-if="thread.done[row - 1]" class="deadlock-done">✓ 第 {{ thread.done[row - 1] }} 步</span>
        </td>
      </tr></tbody>
    </table>
    <div class="deadlock-caption" :class="{ deadlocked: current === 10 }" aria-live="polite"><strong>{{ caption[0] }}</strong><span>{{ caption[1] }}</span></div>
  </div>
</template>

<style>
.deadlock-demo { text-align:left; margin:10px 0 12px; }
.deadlock-state { display:flex; justify-content:space-between; gap:20px; font-size:14px; line-height:1.5; margin-bottom:5px; color:#475569; }
.deadlock-state>span:last-child { font-family:Consolas,monospace; }
.deadlock-demo .deadlock-program { width:100%; table-layout:fixed; margin:0; border-collapse:collapse; font-size:17px; line-height:1.35; }
.deadlock-demo .deadlock-program th { padding:3px 10px 5px; text-align:left; font-size:17px; border-bottom:1px solid #94a3b8; }
.deadlock-program th small { display:block; min-height:18px; font-size:13px; line-height:1.4; font-weight:400; color:#475569; }
.deadlock-demo .deadlock-program td { padding:2px 9px; border:1px solid #cbd5e1; height:26px; line-height:1.2; color:#334155; white-space:nowrap; }
.deadlock-program .deadlock-line { display:inline-block; width:17px; color:#94a3b8; font:12px Consolas,monospace; }
.deadlock-program code { font-size:16px; padding:1px 4px; }
.deadlock-program .done { color:#475569; background:#f1f5f9; }
.deadlock-program .next { background:#fff8e8; }
.deadlock-program .latest { outline:2px solid #f59e0b; outline-offset:-2px; }
.deadlock-program .deadlock-next { font-size:12px; color:#b45309; margin-left:6px; }
.deadlock-program .deadlock-done { font-size:12px; color:#15803d; margin-left:6px; }
.deadlock-demo .deadlock-program .stopped { background:#ffe4e6; outline:2px solid #dc2626; outline-offset:-2px; color:#b91c1c; }
.deadlock-program .deadlock-stop { color:#b91c1c; font-size:13px; font-weight:600; margin-left:6px; }
.deadlock-program th .waiting { color:#b91c1c; font-weight:600; }
.deadlock-caption { display:flex; flex-direction:column; gap:3px; min-height:50px; padding-top:7px; margin-top:7px; border-top:2px solid #f59e0b; font-size:15px; line-height:1.4; }
.deadlock-caption strong { font-size:17px; color:#b45309; }
.deadlock-caption.deadlocked { border-color:#ef4444; }
.deadlock-caption.deadlocked strong { color:#dc2626; }
html.dark .deadlock-state,html.dark .deadlock-program th small { color:#cbd5e1; }
html.dark .deadlock-demo .deadlock-program td { border-color:#475569; color:#e2e8f0; }
html.dark .deadlock-program .done { background:#1e293b; }
html.dark .deadlock-program .next { background:#312819; }
html.dark .deadlock-program .deadlock-next,html.dark .deadlock-caption strong { color:#fbbf24; }
html.dark .deadlock-program .deadlock-done { color:#86efac; }
html.dark .deadlock-demo .deadlock-program .stopped { background:#451a25; color:#fda4af; }
html.dark .deadlock-program .deadlock-stop,html.dark .deadlock-program th .waiting,html.dark .deadlock-caption.deadlocked strong { color:#fda4af; }
.deadlock-homework h1 { margin-bottom:6px; }
.deadlock-homework>p { margin:8px 0; }
.deadlock-homework>p:first-of-type { font-size:16px; line-height:20px; margin:4px 0 8px; }
.deadlock-homework .deadlock-questions { font-size:17px; line-height:1.5; margin:4px 0 0; padding-left:1.3em; }
.deadlock-homework .deadlock-questions li { margin:2px 0; line-height:1.5; }
</style>
