<template>
  <section id="sobre" class="relative pt-16 pb-20 sm:pt-24 sm:pb-24">
    <div class="mx-auto max-w-5xl px-6">
      <div class="max-w-3xl">
        <div
          class="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-400"
        >
          <span class="relative flex h-2 w-2">
            <span
              class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"
            />
            <span
              class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"
            />
          </span>
          {{ pick(UI_COPY.hero.status) }}
        </div>

        <h1
          class="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]"
        >
          {{ PROFILE.name }}
        </h1>

        <p class="mt-3 font-mono text-base text-emerald-400 sm:text-lg">
          <span class="text-zinc-600">&gt;</span>
          {{ pick(UI_COPY.hero.role) }}
        </p>

        <p
          class="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          {{ pick(UI_COPY.hero.bio) }}
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projetos"
            class="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
          >
            {{ pick(UI_COPY.hero.ctaProjects) }}
            <svg
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>

          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800/80"
            @click="$emit('open-cv')"
          >
            <svg
              class="h-4 w-4 text-zinc-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
              />
              <path d="M14 2v6h6" />
              <path d="M16 13H8" />
              <path d="M16 17H8" />
            </svg>
            {{ pick(UI_COPY.hero.ctaCv) }}
          </button>

          <div class="ml-1 flex items-center gap-1.5">
            <a
              :href="PROFILE.github"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              class="rounded-lg border border-zinc-800/90 bg-zinc-900/50 p-2.5 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <svg
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.18-.02-2.14-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
                />
              </svg>
            </a>
            <a
              :href="PROFILE.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              class="rounded-lg border border-zinc-800/90 bg-zinc-900/50 p-2.5 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <svg
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M4.98 3.5a2.48 2.48 0 1 0 0 4.96 2.48 2.48 0 0 0 0-4.96ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.05 3.77-2.05C21.65 8.59 22 11.24 22 14.68V21h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21h-4V9Z"
                />
              </svg>
            </a>
            <a
              :href="`mailto:${PROFILE.email}`"
              aria-label="Email"
              class="rounded-lg border border-zinc-800/90 bg-zinc-900/50 p-2.5 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <svg
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Compact technical highlights strip -->
      <div
        class="mt-14 grid gap-3 border-t border-zinc-800/80 pt-8 sm:grid-cols-3"
      >
        <div
          v-for="(metric, idx) in UI_COPY.hero.metrics"
          :key="idx"
          class="rounded-xl border border-zinc-800/70 bg-zinc-900/40 px-4 py-3.5"
        >
          <p
            class="font-mono text-[11px] uppercase tracking-wider text-zinc-500"
          >
            {{ pick(metric.label) }}
          </p>
          <p class="mt-1 text-sm font-medium text-zinc-200">
            {{ pick(metric.value) }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { PROFILE, UI_COPY } from "~/data/portfolio";

defineEmits<{
  (e: "open-cv"): void;
}>();

const { pick } = useLocale();
</script>
