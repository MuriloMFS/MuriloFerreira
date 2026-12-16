<template>
  <section id="experiencia" class="border-t border-zinc-900 py-20 sm:py-24">
    <div class="mx-auto max-w-5xl px-6">
      <p class="font-mono text-xs tracking-widest text-emerald-400">
        {{ UI_COPY.experience.sectionCode }}
      </p>
      <h2 class="mt-2 text-3xl font-bold tracking-tight text-zinc-50">
        {{ pick(UI_COPY.experience.title) }}
      </h2>
      <p
        class="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base"
      >
        {{ pick(UI_COPY.experience.subtitle) }}
      </p>

      <div class="mt-12 grid gap-12 lg:grid-cols-[1.45fr_1fr]">
        <!-- Vertical Experience Timeline -->
        <ol class="relative space-y-9 border-l border-zinc-800 pl-7">
          <li
            v-for="item in EXPERIENCES"
            :key="item.id"
            class="relative"
          >
            <span
              class="absolute -left-[33px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border"
              :class="
                item.current
                  ? 'border-emerald-400 bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.7)]'
                  : 'border-zinc-700 bg-zinc-900'
              "
              aria-hidden="true"
            />

            <div class="flex flex-wrap items-center gap-2">
              <span class="font-mono text-xs text-zinc-500">
                {{ pick(item.period) }}
              </span>
              <span class="text-zinc-700">·</span>
              <span class="font-mono text-xs text-zinc-500">
                {{ pick(item.location) }}
              </span>
              <span
                v-if="item.current"
                class="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400"
              >
                {{ pick(UI_COPY.experience.currentBadge) }}
              </span>
            </div>

            <h3 class="mt-1.5 text-base font-semibold text-zinc-100">
              {{ pick(item.role) }}
              <span class="mx-1.5 font-normal text-zinc-500">·</span>
              <span class="text-emerald-400/90">{{ item.company }}</span>
            </h3>

            <ul class="mt-2.5 space-y-1.5">
              <li
                v-for="(bullet, idx) in item.bullets"
                :key="idx"
                class="flex items-start gap-2 text-sm leading-relaxed text-zinc-400"
              >
                <span
                  class="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-600"
                  aria-hidden="true"
                />
                <span>{{ pick(bullet) }}</span>
              </li>
            </ul>

            <div class="mt-3.5 flex flex-wrap gap-1.5">
              <span
                v-for="tag in item.tags"
                :key="tag"
                class="rounded-md border border-zinc-800/80 bg-zinc-900/70 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
              >
                {{ tag }}
              </span>
            </div>
          </li>
        </ol>

        <!-- Education, Languages & Soft Skills -->
        <div class="space-y-6">
          <div>
            <h3
              class="mb-4 font-mono text-xs uppercase tracking-wider text-zinc-500"
            >
              {{ pick(UI_COPY.experience.educationTitle) }}
            </h3>
            <div class="space-y-3">
              <div
                v-for="edu in EDUCATION"
                :key="edu.id"
                class="rounded-xl border border-zinc-800/80 bg-[#111114] p-4"
              >
                <p class="font-mono text-[11px] text-emerald-400/90">
                  {{ pick(edu.period) }}
                </p>
                <p class="mt-1 text-sm font-semibold text-zinc-100">
                  {{ pick(edu.course) }}
                </p>
                <p class="mt-0.5 text-xs text-zinc-400">
                  {{ edu.institution }} · {{ pick(edu.location) }}
                </p>
              </div>
            </div>
          </div>

          <div class="rounded-xl border border-zinc-800/80 bg-[#111114] p-4">
            <h3
              class="font-mono text-xs uppercase tracking-wider text-zinc-500"
            >
              {{ pick(UI_COPY.experience.languagesTitle) }}
            </h3>
            <p class="mt-2 text-sm text-zinc-300">
              {{ pick(UI_COPY.cv.languages) }}
            </p>
          </div>

          <div class="rounded-xl border border-zinc-800/80 bg-[#111114] p-4">
            <h3
              class="font-mono text-xs uppercase tracking-wider text-zinc-500"
            >
              {{ pick(UI_COPY.experience.softSkillsTitle) }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-zinc-400">
              {{ pick(UI_COPY.cv.softSkills) }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { EDUCATION, EXPERIENCES, UI_COPY } from "~/data/portfolio";

const { pick } = useLocale();
</script>
