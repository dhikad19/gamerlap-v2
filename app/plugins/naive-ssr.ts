import { defineNuxtPlugin } from "#app";
import { setup } from "@css-render/vue3-ssr";

export default defineNuxtPlugin((nuxtApp) => {
  if (process.server) {
    const { collect } = setup(nuxtApp.vueApp);

    nuxtApp.hooks.hook("app:rendered", () => {
      const style = collect();
      nuxtApp.ssrContext!.head.push({
        style: [{ children: style }],
      });
    });
  }
});
