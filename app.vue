<template>
  <div class="relative min-h-screen bg-[#09090b] text-zinc-100">
    <!-- Subtle top radial glow & technical grid -->
    <div
      class="pointer-events-none fixed inset-0 bg-tech-grid opacity-60"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_65%_50%_at_50%_-15%,rgba(16,185,129,0.12),transparent)]"
      aria-hidden="true"
    />

    <!-- Minimal Sticky Header -->
    <header
      class="sticky top-0 z-40 border-b border-zinc-900/90 bg-[#09090b]/80 backdrop-blur-md"
    >
      <div
        class="mx-auto flex h-16 max-w-5xl items-center justify-between px-6"
      >
        <a
          href="#sobre"
          class="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-emerald-400"
        >
          <span class="h-2 w-2 rounded-full bg-emerald-400" />
          <span>{{ PROFILE.handle }}</span>
        </a>

        <!-- Desktop Nav -->
        <nav class="hidden items-center gap-1 md:flex" aria-label="Principal">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            class="rounded-lg px-3 py-1.5 text-sm transition-colors"
            :class="
              activeSection === item.id
                ? 'bg-zinc-900 font-medium text-emerald-400'
                : 'text-zinc-400 hover:text-zinc-100'
            "
          >
            {{ pick(item.label) }}
          </a>
        </nav>

        <!-- Actions: Locale + CV + Mobile Toggle -->
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-900/70 p-0.5 font-mono text-[11px]"
            aria-label="Alternar idioma"
            @click="toggleLocale"
          >
            <span
              class="rounded-md px-2 py-1 transition-colors"
              :class="
                locale === 'pt-br'
                  ? 'bg-zinc-800 font-semibold text-emerald-400'
                  : 'text-zinc-500'
              "
            >
              PT
            </span>
            <span
              class="rounded-md px-2 py-1 transition-colors"
              :class="
                locale === 'en-us'
                  ? 'bg-zinc-800 font-semibold text-emerald-400'
                  : 'text-zinc-500'
              "
            >
              EN
            </span>
          </button>

          <button
            type="button"
            class="hidden rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 sm:inline-flex"
            @click="cvOpen = true"
          >
            {{ pick(UI_COPY.nav.cv) }}
          </button>

          <button
            type="button"
            aria-label="Abrir menu"
            class="inline-flex rounded-lg border border-zinc-800 bg-zinc-900/70 p-2 text-zinc-300 md:hidden"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <svg
              v-if="!mobileMenuOpen"
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
            <svg
              v-else
              class="h-4 w-4"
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

      <!-- Mobile Dropdown Menu -->
      <nav
        v-if="mobileMenuOpen"
        class="border-t border-zinc-900 bg-[#09090b] px-6 py-4 md:hidden"
        aria-label="Menu mobile"
      >
        <div class="flex flex-col space-y-1">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            class="rounded-lg px-3 py-2 text-sm"
            :class="
              activeSection === item.id
                ? 'bg-zinc-900 font-medium text-emerald-400'
                : 'text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-100'
            "
            @click="mobileMenuOpen = false"
          >
            {{ pick(item.label) }}
          </a>
          <button
            type="button"
            class="mt-2 rounded-lg border border-zinc-800 px-3 py-2 text-left font-mono text-xs text-zinc-200"
            @click="
              mobileMenuOpen = false;
              cvOpen = true;
            "
          >
            {{ pick(UI_COPY.nav.cv) }}
          </button>
        </div>
      </nav>
    </header>

    <!-- Main Sections -->
    <main class="relative z-10">
      <HeroSection @open-cv="cvOpen = true" />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
    </main>

    <SiteFooter class="relative z-10" />

    <ResumeModal :open="cvOpen" @close="cvOpen = false" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { PROFILE, UI_COPY } from "~/data/portfolio";

const { locale, setLocale, toggleLocale, pick } = useLocale();

const navItems = [
  { id: "sobre", label: UI_COPY.nav.about },
  { id: "projetos", label: UI_COPY.nav.projects },
  { id: "stack", label: UI_COPY.nav.skills },
  { id: "experiencia", label: UI_COPY.nav.experience },
];

const activeSection = ref("sobre");
const mobileMenuOpen = ref(false);
const cvOpen = ref(false);

let observer: IntersectionObserver | null = null;

onMounted(() => {
  try {
    const saved = window.localStorage.getItem("portfolio-locale");
    if (saved === "pt-br" || saved === "en-us") {
      setLocale(saved);
    }
  } catch {
    // ignore storage restrictions
  }

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target?.id) {
        activeSection.value = visible[0].target.id;
      }
    },
    {
      rootMargin: "-25% 0px -55% 0px",
      threshold: [0.1, 0.3, 0.6],
    }
  );

  for (const item of navItems) {
    const el = document.getElementById(item.id);
    if (el) observer.observe(el);
  }
});

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>
