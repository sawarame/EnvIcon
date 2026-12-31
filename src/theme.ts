import { definePreset } from "@primeuix/themes";
import Aura from "@primeuix/themes/aura";

/**
 * EnvIcon 共通のやわらかいモダン・クリーン調（Soft Indigo × Slate）PrimeVue テーマプリセット
 * 強すぎる白黒コントラストを避け、落ち着いたインディゴのアクセントと軽やかな面・境界線で
 * ライト・ダーク双方の心地よい操作感と各環境カラーの視認性を両立する
 */
export const EnvIconThemePreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: "{indigo.50}",
      100: "{indigo.100}",
      200: "{indigo.200}",
      300: "{indigo.300}",
      400: "{indigo.400}",
      500: "{indigo.500}",
      600: "{indigo.600}",
      700: "{indigo.700}",
      800: "{indigo.800}",
      900: "{indigo.900}",
      950: "{indigo.950}",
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
          color: "{indigo.600}",
          inverseColor: "#ffffff",
          contrastColor: "#ffffff",
          hoverColor: "{indigo.500}",
          activeColor: "{indigo.700}",
        },
        highlight: {
          background: "{indigo.50}",
          focusBackground: "{indigo.100}",
          color: "{indigo.700}",
          focusColor: "{indigo.800}",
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
          color: "{indigo.500}",
          inverseColor: "#ffffff",
          contrastColor: "#ffffff",
          hoverColor: "{indigo.400}",
          activeColor: "{indigo.600}",
        },
        highlight: {
          background: "rgba(129, 140, 248, 0.16)",
          focusBackground: "rgba(129, 140, 248, 0.24)",
          color: "{indigo.200}",
          focusColor: "{indigo.100}",
        },
      },
    },
  },
  components: {
    button: {
      root: {
        borderRadius: "10px",
      },
    },
    toggleswitch: {
      colorScheme: {
        light: {
          root: {
            background: "{slate.300}",
            hoverBackground: "{slate.400}",
            checkedBackground: "{indigo.500}",
            checkedHoverBackground: "{indigo.600}",
          },
          handle: {
            background: "#ffffff",
            hoverBackground: "#ffffff",
            checkedBackground: "#ffffff",
            checkedHoverBackground: "#ffffff",
          },
        },
        dark: {
          root: {
            background: "{slate.700}",
            hoverBackground: "{slate.600}",
            checkedBackground: "{indigo.500}",
            checkedHoverBackground: "{indigo.400}",
          },
          handle: {
            background: "{slate.300}",
            hoverBackground: "#ffffff",
            checkedBackground: "#ffffff",
            checkedHoverBackground: "#ffffff",
          },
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
