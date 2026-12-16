<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    role="dialog"
    aria-modal="true"
    @click.self="$emit('close')"
  >
    <div
      class="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114] shadow-2xl"
    >
      <!-- Modal Header -->
      <div
        class="flex items-center justify-between border-b border-zinc-800 px-6 py-4"
      >
        <div class="flex items-center gap-2 font-mono text-xs text-emerald-400">
          <span>CV //</span>
          <span class="text-zinc-200">{{ pick(UI_COPY.cv.title) }}</span>
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            class="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
            @click="printResume"
          >
            {{ pick(UI_COPY.cv.printBtn) }}
          </button>
          <button
            type="button"
            aria-label="Fechar currículo"
            class="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
            @click="$emit('close')"
          >
            <svg
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Scrollable CV Content -->
      <div class="space-y-7 overflow-y-auto px-6 py-6 text-sm text-zinc-300">
        <div class="border-b border-zinc-800 pb-5">
          <h2 class="text-2xl font-bold text-zinc-50">
            {{ PROFILE.fullName }}
          </h2>
          <p class="mt-1 font-mono text-xs text-emerald-400">
            {{ pick(UI_COPY.hero.role) }}
          </p>
          <div
            class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-400"
          >
            <a :href="`mailto:${PROFILE.email}`" class="hover:text-emerald-400">
              {{ PROFILE.email }}
            </a>
            <span>{{ PROFILE.phone }}</span>
            <a
              :href="PROFILE.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-emerald-400"
            >
              linkedin.com/in/muriloferreiradev
            </a>
            <a
              :href="PROFILE.github"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-emerald-400"
            >
              github.com/MuriloMFS
            </a>
          </div>
        </div>

        <div>
          <h3
            class="mb-2 font-mono text-xs uppercase tracking-wider text-zinc-500"
          >
            {{ pick(UI_COPY.cv.summaryTitle) }}
          </h3>
          <p class="leading-relaxed text-zinc-300">
            {{ pick(UI_COPY.cv.summaryText) }}
          </p>
        </div>

        <div>
          <h3
            class="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-500"
          >
            {{ pick(UI_COPY.experience.title) }}
          </h3>
          <div class="space-y-4">
            <div v-for="exp in EXPERIENCES" :key="exp.id">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <p class="font-semibold text-zinc-100">
                  {{ pick(exp.role) }} —
                  <span class="text-emerald-400">{{ exp.company }}</span>
                  <span class="font-normal text-zinc-500">
                    · {{ pick(exp.location) }}
                  </span>
                </p>
                <span class="font-mono text-xs text-zinc-500">
                  {{ pick(exp.period) }}
                </span>
              </div>
              <ul class="mt-1.5 space-y-1 text-xs leading-relaxed text-zinc-400">
                <li v-for="(b, i) in exp.bullets" :key="i">• {{ pick(b) }}</li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h3
            class="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-500"
          >
            {{ pick(UI_COPY.skills.title) }}
          </h3>
          <div class="grid gap-3 sm:grid-cols-3">
            <div
              v-for="group in SKILL_GROUPS"
              :key="group.id"
              class="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-3.5"
            >
              <p class="text-xs font-semibold text-zinc-100">
                {{ pick(group.title) }}
              </p>
              <p class="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {{ group.items.join(" · ") }}
              </p>
            </div>
          </div>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <h3
              class="mb-2 font-mono text-xs uppercase tracking-wider text-zinc-500"
            >
              {{ pick(UI_COPY.experience.educationTitle) }}
            </h3>
            <ul class="space-y-2">
              <li v-for="edu in EDUCATION" :key="edu.id" class="text-xs">
                <p class="font-semibold text-zinc-100">
                  {{ pick(edu.course) }}
                </p>
                <p class="text-zinc-400">
                  {{ edu.institution }} · {{ pick(edu.location) }} ·
                  {{ pick(edu.period) }}
                </p>
              </li>
            </ul>
          </div>

          <div>
            <h3
              class="mb-2 font-mono text-xs uppercase tracking-wider text-zinc-500"
            >
              {{ pick(UI_COPY.experience.languagesTitle) }}
            </h3>
            <p class="text-xs text-zinc-300">
              {{ pick(UI_COPY.cv.languages) }}
            </p>
            <p class="mt-2 text-xs text-zinc-400">
              {{ pick(UI_COPY.cv.softSkills) }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted } from "vue";
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
  UI_COPY,
} from "~/data/portfolio";

const props = defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  (e: "close"): void;
}>();

const { pick } = useLocale();

const printResume = () => {
  if (process.client) window.print();
};

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === "Escape" && props.open) {
    emit("close");
  }
};

onMounted(() => window.addEventListener("keydown", onKeyDown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeyDown));
</script>
