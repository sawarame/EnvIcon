import { definePreset } from "@primeuix/themes";
import Aura from "@primeuix/themes/aura";

/**
 * EnvIcon 共通のモノクロ／スレート基調（Noir）PrimeVue テーマプリセット
 * 画面基盤を洗練された無彩色・スレート階調で統一し、各環境のバッジカラーが最も際立つ配色とする
 */
export const EnvIconThemePreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: "{slate.50}",
      100: "{slate.100}",
      200: "{slate.200}",
      300: "{slate.300}",
      400: "{slate.400}",
      500: "{slate.500}",
      600: "{slate.600}",
      700: "{slate.700}",
      800: "{slate.800}",
      900: "{slate.900}",
      950: "{slate.950}",
    },
    colorScheme: {
      light: {
        surface: {
          0: "#ffffff",
          50: "{slate.50}",
          100: "{slate.100}",
          200: "{slate.200}",
          300: "{slate.300}",
          400: "{slate.400}",
          500: "{slate.500}",
          600: "{slate.600}",
          700: "{slate.700}",
          800: "{slate.800}",
          900: "{slate.900}",
          950: "{slate.950}",
        },
        primary: {
          color: "{slate.900}",
          inverseColor: "#ffffff",
          contrastColor: "#ffffff",
          hoverColor: "{slate.800}",
          activeColor: "{slate.700}",
        },
        highlight: {
          background: "{slate.900}",
          focusBackground: "{slate.800}",
          color: "#ffffff",
          focusColor: "#ffffff",
        },
      },
      dark: {
        surface: {
          0: "#ffffff",
          50: "{slate.50}",
          100: "{slate.100}",
          200: "{slate.200}",
          300: "{slate.300}",
          400: "{slate.400}",
          500: "{slate.500}",
          600: "{slate.600}",
          700: "{slate.700}",
          800: "{slate.800}",
          900: "{slate.900}",
          950: "{slate.950}",
        },
        primary: {
          color: "{slate.50}",
          inverseColor: "{slate.950}",
          contrastColor: "{slate.950}",
          hoverColor: "{slate.200}",
          activeColor: "{slate.300}",
        },
        highlight: {
          background: "rgba(248, 250, 252, 0.16)",
          focusBackground: "rgba(248, 250, 252, 0.24)",
          color: "#ffffff",
          focusColor: "#ffffff",
        },
      },
    },
  },
});

/**
 * Options 画面および Popup 画面で共通利用する PrimeVue テーマ設定を生成する関数
 * @returns PrimeVue 初期化時に渡す theme 設定オブジェクト
 */
export const createPrimeVueThemeConfig = () => ({
  preset: EnvIconThemePreset,
  options: {
    darkModeSelector: ".my-app-dark",
  },
});
