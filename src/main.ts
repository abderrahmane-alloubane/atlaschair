import { createApp, watch } from "vue";
import App from "./App.vue";
import { applyDocumentLocale, i18n, type Locale } from "./i18n";
import "./style.css";

applyDocumentLocale("fr");

watch(i18n.global.locale, (locale) => {
  applyDocumentLocale(locale as Locale);
});

createApp(App).use(i18n).mount("#app");
