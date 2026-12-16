// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },
  ssr: true,
  components: true,
  devServer: {
    port: 3030,
  },
  modules: ["@nuxtjs/tailwindcss"],
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      title: "Murilo Ferreira — Software Developer & Pentester",
      htmlAttrs: {
        lang: "pt-BR",
        class: "dark scroll-smooth",
      },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Portfólio de Murilo Ferreira — Desenvolvedor Full-Stack e Pentester (AppSec). Projetos de engenharia de software, ferramentas open-source e segurança ofensiva.",
        },
        { name: "theme-color", content: "#09090b" },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap",
        },
      ],
    },
  },
  tailwindcss: {
    configPath: "tailwind.config",
    viewer: false,
  },
});
