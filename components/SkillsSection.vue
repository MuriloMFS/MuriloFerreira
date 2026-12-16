<template>
  <section id="stack" class="border-t border-zinc-900 py-20 sm:py-24">
    <div class="mx-auto max-w-5xl px-6">
      <p class="font-mono text-xs tracking-widest text-emerald-400">
        {{ UI_COPY.skills.sectionCode }}
      </p>
      <h2 class="mt-2 text-3xl font-bold tracking-tight text-zinc-50">
        {{ pick(UI_COPY.skills.title) }}
      </h2>
      <p class="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
        {{ pick(UI_COPY.skills.subtitle) }}
      </p>

      <div class="mt-10 grid gap-5 md:grid-cols-3">
        <div
          v-for="group in SKILL_GROUPS"
          :key="group.id"
          class="rounded-2xl border border-zinc-800/80 bg-[#111114] p-6"
        >
          <div class="mb-4 flex items-center justify-between">
            <span
              class="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-400"
            >
              {{ group.code }}
            </span>
          </div>

          <h3 class="text-base font-semibold text-zinc-100">
            {{ pick(group.title) }}
          </h3>
          <p class="mt-1.5 text-xs leading-relaxed text-zinc-400">
            {{ pick(group.subtitle) }}
          </p>

          <ul class="mt-5 flex flex-wrap gap-1.5">
            <li
              v-for="item in group.items"
              :key="item"
              class="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 font-mono text-xs text-zinc-300"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { SKILL_GROUPS, UI_COPY } from "~/data/portfolio";

const { pick } = useLocale();
</script>
