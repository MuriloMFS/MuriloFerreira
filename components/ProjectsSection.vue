<template>
  <section id="projetos" class="border-t border-zinc-900 py-20 sm:py-24">
    <div class="mx-auto max-w-5xl px-6">
      <div
        class="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p class="font-mono text-xs tracking-widest text-emerald-400">
            {{ UI_COPY.projects.sectionCode }}
          </p>
          <h2 class="mt-2 text-3xl font-bold tracking-tight text-zinc-50">
            {{ pick(UI_COPY.projects.title) }}
          </h2>
          <p
            class="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base"
          >
            {{ pick(UI_COPY.projects.subtitle) }}
          </p>
        </div>

        <div
          class="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filtrar projetos"
        >
          <button
            v-for="tab in filterTabs"
            :key="tab.id"
            type="button"
            class="rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors"
            :class="
              activeFilter === tab.id
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
            "
            @click="activeFilter = tab.id"
          >
            {{ pick(tab.label) }}
          </button>
        </div>
      </div>

      <!-- Unified Projects Grid -->
      <div class="grid gap-5 md:grid-cols-2">
        <article
          v-for="project in visibleProjects"
          :key="project.id"
          class="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#111114] p-6 transition-all duration-200 hover:border-emerald-500/40 hover:bg-zinc-900/80"
        >
          <div>
            <div class="mb-4 flex items-start justify-between gap-3">
              <div class="flex items-center gap-3">
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-emerald-400 transition-colors group-hover:border-emerald-500/30"
                >
                  <ProjectIcon :name="project.icon" />
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-zinc-100">
                    {{ project.title }}
                  </h3>
                  <span class="font-mono text-xs text-zinc-500">
                    {{ pick(project.badge) }} · {{ pick(project.period) }}
                  </span>
                </div>
              </div>
            </div>

            <p class="text-sm leading-relaxed text-zinc-400">
              {{ pick(project.summary) }}
            </p>

            <div class="mt-5 flex flex-wrap gap-1.5">
              <span
                v-for="tech in project.stack"
                :key="tech"
                class="rounded-md border border-zinc-800 bg-zinc-950/80 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
              >
                {{ tech }}
              </span>
            </div>
          </div>

          <div
            class="mt-6 flex items-center gap-4 border-t border-zinc-800/60 pt-4 text-xs font-medium"
          >
            <button
              type="button"
              class="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-zinc-50"
              @click="openModal(project)"
            >
              {{ pick(UI_COPY.projects.detailsBtn) }}
              <svg
                class="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>

            <div class="ml-auto flex items-center gap-3">
              <a
                v-if="project.githubUrl"
                :href="project.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-zinc-100"
              >
                {{ pick(UI_COPY.projects.repoBtn) }}
                <svg
                  class="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>

              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-emerald-400 transition-colors hover:text-emerald-300"
              >
                {{ pick(UI_COPY.projects.liveBtn) }}
                <svg
                  class="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- Project Details Modal -->
    <div
      v-if="selectedProject"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      @click.self="selectedProject = null"
    >
      <div
        class="w-full max-w-xl rounded-2xl border border-zinc-800 bg-[#111114] p-6 shadow-2xl"
      >
        <div class="flex items-start justify-between gap-4">
          <div class="flex items-center gap-3">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
            >
              <ProjectIcon :name="selectedProject.icon" />
            </div>
            <div>
              <h3 class="text-xl font-bold text-zinc-50">
                {{ selectedProject.title }}
              </h3>
              <p class="font-mono text-xs text-zinc-500">
                {{ pick(selectedProject.badge) }} ·
                {{ pick(selectedProject.period) }}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Fechar modal"
            class="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
            @click="selectedProject = null"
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

        <p class="mt-5 text-sm leading-relaxed text-zinc-300">
          {{ pick(selectedProject.details) }}
        </p>

        <div class="mt-5">
          <p
            class="mb-2.5 font-mono text-xs uppercase tracking-wider text-zinc-500"
          >
            {{ pick(UI_COPY.projects.highlightsTitle) }}
          </p>
          <ul class="space-y-2">
            <li
              v-for="(item, idx) in selectedProject.highlights"
              :key="idx"
              class="flex items-start gap-2 text-sm text-zinc-300"
            >
              <span
                class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
              />
              <span>{{ pick(item) }}</span>
            </li>
          </ul>
        </div>

        <div class="mt-5 flex flex-wrap gap-1.5">
          <span
            v-for="tech in selectedProject.stack"
            :key="tech"
            class="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-300"
          >
            {{ tech }}
          </span>
        </div>

        <div
          class="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-zinc-800 pt-4"
        >
          <a
            v-if="selectedProject.githubUrl"
            :href="selectedProject.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:bg-zinc-800"
          >
            {{ pick(UI_COPY.projects.repoBtn) }}
          </a>
          <a
            v-if="selectedProject.liveUrl"
            :href="selectedProject.liveUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
          >
            {{ pick(UI_COPY.projects.liveBtn) }}
          </a>
          <button
            type="button"
            class="rounded-lg border border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-200"
            @click="selectedProject = null"
          >
            {{ pick(UI_COPY.projects.closeBtn) }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import {
  PROJECTS,
  UI_COPY,
  type PortfolioProject,
  type ProjectCategory,
} from "~/data/portfolio";

type FilterId = "all" | ProjectCategory;

const { pick } = useLocale();
const activeFilter = ref<FilterId>("all");
const selectedProject = ref<PortfolioProject | null>(null);

const filterTabs: Array<{
  id: FilterId;
  label: { "pt-br": string; "en-us": string };
}> = [
  { id: "all", label: UI_COPY.projects.filters.all },
  { id: "security", label: UI_COPY.projects.filters.security },
  { id: "fullstack", label: UI_COPY.projects.filters.fullstack },
  { id: "games", label: UI_COPY.projects.filters.games },
];

const visibleProjects = computed(() => {
  if (activeFilter.value === "all") return PROJECTS;
  return PROJECTS.filter((p) => p.category === activeFilter.value);
});

const openModal = (project: PortfolioProject) => {
  selectedProject.value = project;
};

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === "Escape" && selectedProject.value) {
    selectedProject.value = null;
  }
};

onMounted(() => window.addEventListener("keydown", onKeyDown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeyDown));
</script>
