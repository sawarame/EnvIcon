import { createApp } from "vue";
import PrimeVue from "primevue/config";
import ToastService from "primevue/toastservice";
import ConfirmationService from "primevue/confirmationservice";
import App from "./options/App.vue";
import { createPrimeVueThemeConfig } from "./theme";

// PrimeVueのスタイル（アイコンなど）
import "primeicons/primeicons.css";

const app = createApp(App);
app.use(PrimeVue, {
  theme: createPrimeVueThemeConfig(),
});
app.use(ToastService);
app.use(ConfirmationService);
app.mount("#app");
