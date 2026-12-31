import { createApp } from "vue";
import PrimeVue from "primevue/config";
import PopupApp from "./popup/PopupApp.vue";
import { createPrimeVueThemeConfig } from "./theme";

// PrimeVue 用のアイコンスタイルを読み込む
import "primeicons/primeicons.css";

const app = createApp(PopupApp);
app.use(PrimeVue, {
  theme: createPrimeVueThemeConfig(),
});
app.mount("#app");
