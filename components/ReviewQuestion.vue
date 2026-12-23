<script setup lang="ts">
defineProps<{
  lab: string
  kind?: string
  answer?: string
  revealed?: boolean
}>()
</script>

<template>
  <section class="review-body" :class="{ revealed }" :data-key="answer">
    <div class="review-meta">
      <Link :to="2">{{ lab }}</Link>
      <span v-if="kind">{{ kind }}</span>
    </div>
    <slot />
  </section>
</template>

<style>
.review-body {
  --accent: #036b93;
  --correct: #087454;
  --rule: #b5c4cf;
  --muted: #526375;
  font-size: 20px;
  line-height: 1.55;
}
.dark .review-body {
  --accent: #7dd3fc;
  --correct: #86efac;
  --rule: #435363;
  --muted: #b8c7d7;
}
.review-body .review-meta {
  position: absolute;
  top: 52px;
  right: 56px;
  display: flex;
  gap: 16px;
  color: var(--muted);
  font-size: 15px;
}
.review-meta a { color: var(--accent); border: 0; }
.review-body p { margin: 10px 0; font-size: inherit; line-height: 1.55; }
.review-body ol {
  margin: 20px 0;
  padding: 0;
  list-style: none;
  counter-reset: option;
}
.review-body ol > li {
  counter-increment: option;
  position: relative;
  margin: 0;
  padding: 7px 0 7px 40px;
  line-height: 1.5;
  font-size: inherit;
}
.review-body ol > li::before {
  content: counter(option, upper-alpha) ".";
  position: absolute;
  left: 0;
  font-family: Consolas, monospace;
  color: var(--accent);
  font-weight: 600;
}
.review-body.revealed[data-key*="A"] li:nth-child(1),
.review-body.revealed[data-key*="B"] li:nth-child(2),
.review-body.revealed[data-key*="C"] li:nth-child(3),
.review-body.revealed[data-key*="D"] li:nth-child(4) {
  color: var(--correct);
  background: color-mix(in srgb, var(--correct) 9%, transparent);
}
.review-body .solution {
  border-top: 1px solid var(--rule);
  margin-top: 18px;
  padding-top: 12px;
  font-size: 17px;
}
.review-body .solution p { margin: 0; }
.review-body .solution strong { color: var(--correct); margin-right: 14px; }
.review-body.dense { font-size: 17.5px; }
.review-body.dense ol { margin: 12px 0; }
.review-body.dense ol > li { padding: 5px 0 5px 34px; line-height: 1.45; }
.review-body .slidev-code-wrapper { margin: 10px 0; }
.review-body pre.slidev-code { padding: 10px 14px; }
.review-body pre.slidev-code, .review-body pre.slidev-code code {
  font: var(--size, 15px)/var(--leading, 20px) Consolas, monospace !important;
  tab-size: 4;
}
.review-body .two { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; align-items: start; }
.review-body .short ol { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 24px; }
.review-body .short li { padding-top: 4px; padding-bottom: 4px; }
.review-body.with-source { font-size: 16.5px; }
.review-body.with-source p { margin: 6px 0; line-height: 1.4; }
.review-body.with-source ol { margin: 8px 0; }
.review-body.with-source ol > li { padding-top: 3px; padding-bottom: 3px; }
.review-body.with-source .solution { margin-top: 10px; padding-top: 8px; font-size: 16px; }
.review-body .source-pane {
  height: var(--pane);
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-color: var(--muted) transparent;
}
.review-body .source-pane .slidev-code-wrapper { margin: 0; }
.review-body .waitpid-choices { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 22px; align-items: center; }
.review-body .waitpid-choices ol { margin: 0; }

.review-body.lab-guide { font-size: 18px; }
.review-body.lab-guide h3 {
  color: var(--accent);
  font-size: 20px;
  line-height: 1.4;
  margin: 16px 0 6px;
}
.review-body.lab-guide table {
  width: 100%;
  margin: 14px 0;
  font-size: 17px;
  line-height: 1.4;
}
.review-body.lab-guide th, .review-body.lab-guide td {
  padding: 8px 10px;
  border-color: var(--rule);
}
.review-body.lab-guide th { color: var(--accent); }
.review-body.lab-guide td:first-child { white-space: nowrap; }
.review-body.lab-guide code { white-space: nowrap; }
.review-body.lab-guide pre code { white-space: pre; }
.review-body.lab-guide .two { gap: 24px; }
.review-body.lab-guide .two table { font-size: 16px; }
.review-body.lab-guide .two :is(td, th) { padding: 7px 5px; }
.review-body.lab-guide .two > div { min-width: 0; }
</style>
