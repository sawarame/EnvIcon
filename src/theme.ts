import { definePreset } from "@primeuix/themes";
import Aura from "@primeuix/themes/aura";

/**
 * EnvIcon 共通のやわらかいグレー調（Soft Gray）PrimeVue テーマプリセット
 * 強すぎる白黒コントラストや青紫みを抑えた中庸なグレー階調で構成し、
 * ライト・ダーク双方の軽やかな操作感と各環境カラーの視認性を両立する
 */
export const EnvIconThemePreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: "{zinc.50}",
      100: "{zinc.100}",
      200: "{zinc.200}",
      300: "{zinc.300}",
      400: "{zinc.400}",
      500: "{zinc.500}",
      600: "{zinc.600}",
      700: "{zinc.700}",
      800: "{zinc.800}",
      900: "{zinc.900}",
      950: "{zinc.950}",
    },
    colorScheme: {
      light: {
        surface: {
          0: "#ffffff",
          50: "{zinc.50}",
          100: "{zinc.100}",
          200: "{zinc.200}",
          300: "{zinc.300}",
          400: "{zinc.400}",
          500: "{zinc.500}",
          600: "{zinc.600}",
          700: "{zinc.700}",
          800: "{zinc.800}",
          900: "{zinc.900}",
          950: "{zinc.950}",
        },
        primary: {
          color: "{zinc.600}",
          inverseColor: "#ffffff",
          contrastColor: "#ffffff",
          hoverColor: "{zinc.700}",
          activeColor: "{zinc.800}",
        },
        highlight: {
          background: "{zinc.100}",
          focusBackground: "{zinc.200}",
          color: "{zinc.800}",
          focusColor: "{zinc.900}",
        },
      },
      dark: {
        surface: {
          0: "#ffffff",
          50: "{zinc.50}",
          100: "{zinc.100}",
          200: "{zinc.200}",
          300: "{zinc.300}",
          400: "{zinc.400}",
          500: "{zinc.500}",
          600: "{zinc.600}",
          700: "{zinc.700}",
          800: "{zinc.800}",
          900: "{zinc.900}",
          950: "{zinc.950}",
        },
        primary: {
          color: "{zinc.600}",
          inverseColor: "#ffffff",
          contrastColor: "#ffffff",
          hoverColor: "{zinc.500}",
          activeColor: "{zinc.700}",
        },
        highlight: {
          background: "rgba(161, 161, 170, 0.16)",
          focusBackground: "rgba(161, 161, 170, 0.24)",
          color: "{zinc.100}",
          focusColor: "#ffffff",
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
            background: "{zinc.300}",
            hoverBackground: "{zinc.400}",
            checkedBackground: "{zinc.600}",
            checkedHoverBackground: "{zinc.700}",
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
            background: "{zinc.700}",
            hoverBackground: "{zinc.600}",
            checkedBackground: "{zinc.500}",
            checkedHoverBackground: "{zinc.400}",
          },
          handle: {
            background: "{zinc.300}",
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
