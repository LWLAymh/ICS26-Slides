<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import './pipelineClicksHmr'

const props = defineProps<{ step: number }>()
const root = ref<HTMLElement>()
const eax = ref(0)

onMounted(() => {
  const pane = root.value!.querySelector<HTMLElement>('.source-pane')!
  const lines = Array.from(pane.querySelectorAll<HTMLElement>('.line'))
  for (const line of lines) {
    const text = line.textContent!.trim()
    const address = text.match(/^(18a7|18ab|18ad|18b3):/)?.[1]
    if (address) line.dataset.address = address
    const register = text.match(/^rax\s+(0x[\da-f]+)/i)
    if (register) eax.value = Number(register[1]) >>> 0
  }

  const breakpoint = lines.find(line => line.dataset.address === '18ad')!
  watch(() => props.step, (step, previous) => {
    if (step === previous) return
    const top = breakpoint.offsetTop - pane.clientHeight / 2 - 1
    pane.scrollTo({
      top: step ? top : 0,
      left: 0,
      behavior: previous === 0 && step === 1 ? 'smooth' : 'instant',
    })
  }, { immediate: true, flush: 'post' })
})
</script>

<template>
  <div ref="root" class="phase-three" :class="{ paused: step >= 1, registers: step >= 2, bounds: step >= 3, solved: step >= 4 }">
    <slot />
    <aside v-if="step >= 2">
      <div class="trace">
        <div class="label">(gdb) info registers</div>
        <div>rax　0x{{ eax.toString(16) }}　{{ eax }}</div>
      </div>
      <div class="calculation">
        <div>首项为 0，取 %rax 的低 32 位</div>
        <div class="math">%eax = 0x{{ eax.toString(16) }}</div>
        <div class="math">{{ eax }} − 2<sup>32</sup> = <b>{{ eax | 0 }}</b></div>
        <div class="reject">A 的第二个数 −197 ≠ {{ eax | 0 }}</div>
      </div>
      <div v-if="step >= 4" class="limit">
        <strong>第一个数 ≤ 5</strong>，排除 C、D
      </div>
    </aside>
  </div>
</template>

<style scoped>
.phase-three {
  --red: #b42332;
  --gold: #985700;
  position: relative;
}
:global(.dark .phase-three) {
  --red: #ff8888;
  --gold: #ffbe50;
}
.paused { --pane: 200px; }
.registers :deep(.source-pane) {
  width: calc(100% - 322px);
  --size: 14px;
}
.paused :deep([data-address="18ad"]) { --tone: var(--gold); }
.bounds :deep([data-address="18b3"]) { --tone: var(--red); }
.bounds :deep([data-address="18a7"]) { --tone: var(--correct); }
.paused :deep([data-address="18ad"]),
.bounds :deep([data-address="18b3"]),
.bounds :deep([data-address="18a7"]) {
  color: var(--tone);
  background: color-mix(in srgb, var(--tone) 16%, transparent);
  box-shadow: -3px 0 var(--tone);
  font-weight: bold;
}
.paused :deep([data-address="18ad"] span),
.bounds :deep([data-address="18b3"] span),
.bounds :deep([data-address="18a7"] span) { color: var(--tone) !important; }
.bounds :deep([data-address="18ab"] span) { color: var(--red) !important; }
.bounds :deep([data-address="18a7"]) { animation: highlight .22s .18s both; }
.registers :deep(.short li:first-child),
.solved :deep(.short li:nth-child(n+3)) { color: var(--red); }
.registers :deep(.short li:first-child code),
.solved :deep(.short li:nth-child(n+3) code) {
  color: var(--red);
  text-decoration: line-through;
  text-decoration-thickness: 2px;
}
aside {
  position: absolute;
  top: 0;
  right: 0;
  width: 304px;
  height: var(--pane);
  padding-left: 15px;
  border-left: 2px solid var(--rule);
  font-size: 16px;
  line-height: 1.45;
}
.trace, .math { font-family: Consolas, monospace; }
.trace { font-size: 15px; }
.label { color: var(--accent); }
.calculation { margin-top: 5px; }
.math { margin: 3px 0; font-size: 18px; }
.math b { color: var(--gold); }
.reject { color: var(--red); }
.limit { border-top: 1px solid var(--rule); margin-top: 5px; padding-top: 4px; }
.limit strong { color: var(--correct); }
aside, .limit { animation: highlight .22s ease-out; }
@keyframes highlight { from { opacity: .35; } to { opacity: 1; } }
</style>
