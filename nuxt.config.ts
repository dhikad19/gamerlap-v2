export default defineNuxtConfig({
  devtools: {
    enabled: true,
  },

  app: {
    head: {
      link: [
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter&display=swap",
        },
      ],
    },
  },

  build: {
    transpile: ["naive-ui", "vueuc", "@css-render/vue3-ssr"],
  },

  css: ["~/assets/css/main.css"],

  runtimeConfig: {
    mongoUri: process.env.MONGO_URI,
  },

  compatibilityDate: "2025-01-15",

  vite: {
    optimizeDeps: {
      include: [
        "prosemirror-state",
        "prosemirror-view",
        "yjs",
        "y-partykit/provider",
      ],
    },
  },
});
