<script setup lang="ts">
import { computed } from 'vue';
import { PageBadgePosition } from '../../types';
import { t } from '../i18n';

const props = defineProps<{
  /** Favicon プレビュー用の表示テキスト（最大4文字・入力そのままの大文字小文字を保持） */
  faviconBadgeText: string;
  /** ページ内バッジプレビュー用の表示テキスト（最大4文字・大文字化済み） */
  pageBadgeText: string;
  /** 検証済みの安全なバッジ文字色 */
  badgeColor: string;
  /** 検証済みの安全なバッジフチ色 */
  badgeOutlineColor: string;
  /** Favicon 書き換え機能が有効かどうか */
  faviconEnabled: boolean;
  /** ページ内バッジ表示機能が有効かどうか */
  pageBadgeEnabled: boolean;
  /** ページ内バッジの表示位置 */
  pageBadgePosition: PageBadgePosition;
  /** ページ内バッジの設定文字サイズ（px） */
  pageBadgeFontSize: number;
}>();

/**
 * ページ内バッジのミニ画面サイズに合わせたスケーリング済みフォントサイズ（px）を返す算出プロパティ
 */
const scaledPageBadgeFontSize = computed<number>(() => {
  const rawSize = Number.isFinite(props.pageBadgeFontSize)
    ? props.pageBadgeFontSize
    : 24;
  // 10px〜100px の設定値をミニ画面枠で見やすく収まる 10px〜30px の範囲へ滑らかに比率変換する
  const scaled = Math.round(rawSize * 0.48);
  return Math.min(Math.max(scaled, 10), 30);
});

/**
 * ページ内バッジの位置指定に対応する CSS クラス名を返す算出プロパティ
 */
const pageBadgePositionClass = computed<string>(() => {
  switch (props.pageBadgePosition) {
    case 'top-left':
      return 'pos-top-left';
    case 'top-right':
      return 'pos-top-right';
    case 'bottom-left':
      return 'pos-bottom-left';
    case 'bottom-right':
    default:
      return 'pos-bottom-right';
  }
});
</script>

<template>
  <div class="live-preview-panel">
    <div class="preview-panel-header">
      <i class="pi pi-eye" aria-hidden="true"></i>
      <span>{{ t('previewTitle') }}</span>
    </div>

    <div class="preview-grid">
      <!-- 1. ブラウザタブ（Favicon）プレビュー -->
      <div class="preview-card" :class="{ 'is-muted': !faviconEnabled }">
        <div class="preview-card-header">
          <span class="preview-card-title">{{ t('previewFaviconLabel') }}</span>
          <span v-if="!faviconEnabled" class="preview-off-chip">
            {{ t('previewDisabledBadge') }}
          </span>
        </div>

        <div class="browser-chrome-mock">
          <div class="browser-tab-strip">
            <div class="browser-tab-active">
              <!-- 実 Favicon（32x32 キャンバス）と同等構図の SVG モック -->
              <svg
                class="mock-favicon-svg"
                viewBox="0 0 32 32"
                width="24"
                height="24"
                aria-hidden="true"
              >
                <!-- サイト本来の元アイコン表現 -->
                <rect width="32" height="32" rx="6" class="mock-favicon-base-bg" />
                <circle cx="16" cy="14" r="7.5" fill="none" class="mock-favicon-globe" stroke-width="1.6" />
                <ellipse cx="16" cy="14" rx="3.5" ry="7.5" fill="none" class="mock-favicon-globe" stroke-width="1.3" />
                <line x1="8.8" y1="14" x2="23.2" y2="14" class="mock-favicon-globe" stroke-width="1.3" />
                <!-- Favicon 有効時のみオーバーレイ文字を描画 -->
                <text
                  v-if="faviconEnabled"
                  x="16"
                  y="30"
                  text-anchor="middle"
                  font-size="13"
                  font-weight="800"
                  font-family="sans-serif"
                  :fill="badgeColor"
                  :stroke="badgeOutlineColor"
                  stroke-width="3.2"
                  stroke-linejoin="round"
                  paint-order="stroke fill"
                >
                  {{ faviconBadgeText }}
                </text>
              </svg>
              <span class="mock-tab-title">{{ t('previewSampleTabTitle') }}</span>
              <span class="mock-tab-close" aria-hidden="true">×</span>
            </div>
            <div class="browser-tab-inactive" aria-hidden="true"></div>
          </div>
          <div class="browser-address-bar" aria-hidden="true">
            <span class="mock-address-dot"></span>
            <span class="mock-address-text">https://app.example.com</span>
          </div>
        </div>
      </div>

      <!-- 2. ページ内バッジプレビュー -->
      <div class="preview-card" :class="{ 'is-muted': !pageBadgeEnabled }">
        <div class="preview-card-header">
          <span class="preview-card-title">{{ t('previewPageBadgeLabel') }}</span>
          <span v-if="!pageBadgeEnabled" class="preview-off-chip">
            {{ t('previewDisabledBadge') }}
          </span>
        </div>

        <div class="page-viewport-mock">
          <div class="viewport-topbar" aria-hidden="true">
            <span class="viewport-dot"></span>
            <span class="viewport-dot"></span>
            <span class="viewport-dot"></span>
          </div>
          <div class="viewport-canvas">
            <!-- Web ページ本文の控えめなワイヤーフレーム -->
            <div class="viewport-skeleton" aria-hidden="true">
              <div class="skeleton-bar skeleton-title"></div>
              <div class="skeleton-bar skeleton-line"></div>
              <div class="skeleton-bar skeleton-line short"></div>
            </div>

            <!-- ページ内バッジの実描画表現 -->
            <span
              v-if="pageBadgeEnabled"
              class="mock-page-badge"
              :class="pageBadgePositionClass"
              :style="{
                color: badgeColor,
                fontSize: `${scaledPageBadgeFontSize}px`,
                textShadow: `0 0 4px ${badgeOutlineColor}`,
              }"
            >
              {{ pageBadgeText }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.live-preview-panel {
  background: var(--item-bg);
  border: 1px solid var(--border-color);
  border-radius: 14px;
  padding: 1rem 1.25rem 1.15rem;
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 1.25rem;
}

.preview-panel-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.875rem;
}

.preview-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 1rem;
  width: 100%;
  box-sizing: border-box;
}

@media (max-width: 680px) {
  .preview-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

.preview-card {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 0.75rem 0.875rem;
  min-width: 0;
  transition: opacity 0.2s ease, border-color 0.2s ease;
}

.preview-card.is-muted {
  opacity: 0.62;
}

.preview-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.preview-card-title {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-secondary);
}

.preview-off-chip {
  display: inline-flex;
  align-items: center;
  padding: 0.1rem 0.45rem;
  border-radius: 9999px;
  font-size: 0.6875rem;
  font-weight: 700;
  color: var(--text-muted);
  background: var(--item-bg);
  border: 1px solid var(--border-color);
  line-height: 1.25;
}

/* ブラウザタブモック */
.browser-chrome-mock {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  overflow: hidden;
  background: var(--item-bg);
  height: 82px;
  box-sizing: border-box;
}

.browser-tab-strip {
  display: flex;
  align-items: flex-end;
  gap: 0.375rem;
  padding: 0.4rem 0.5rem 0;
  background: var(--item-bg);
  flex: 1;
}

.browser-tab-active {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.32rem 0.6rem;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-bottom: none;
  border-radius: 7px 7px 0 0;
  min-width: 0;
  max-width: 82%;
  box-shadow: 0 -1px 3px rgba(15, 23, 42, 0.04);
}

.browser-tab-inactive {
  width: 34px;
  height: 16px;
  border-radius: 4px 4px 0 0;
  background: var(--border-color);
  opacity: 0.35;
  margin-bottom: 4px;
  flex-shrink: 0;
}

.mock-favicon-svg {
  flex-shrink: 0;
  display: block;
}

.mock-favicon-base-bg {
  fill: #e2e8f0;
}

.mock-favicon-globe {
  stroke: #64748b;
}

:global(:root.my-app-dark) .mock-favicon-base-bg {
  fill: #334155;
}

:global(:root.my-app-dark) .mock-favicon-globe {
  stroke: #94a3b8;
}

.mock-tab-title {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mock-tab-close {
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-left: auto;
  flex-shrink: 0;
  line-height: 1;
}

.browser-address-bar {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.6rem;
  background: var(--card-bg);
  border-top: 1px solid var(--border-color);
}

.mock-address-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background: var(--text-muted);
  opacity: 0.6;
  flex-shrink: 0;
}

.mock-address-text {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ページ内バッジミニ画面モック */
.page-viewport-mock {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  overflow: hidden;
  background: var(--card-bg);
  height: 82px;
  box-sizing: border-box;
}

.viewport-topbar {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.28rem 0.5rem;
  background: var(--item-bg);
  border-bottom: 1px solid var(--border-color);
}

.viewport-dot {
  width: 5px;
  height: 5px;
  border-radius: 9999px;
  background: var(--text-muted);
  opacity: 0.5;
}

.viewport-canvas {
  position: relative;
  flex: 1;
  padding: 0.5rem 0.625rem;
  overflow: hidden;
  background: var(--card-bg);
}

.viewport-skeleton {
  display: flex;
  flex-direction: column;
  gap: 0.32rem;
  opacity: 0.4;
}

.skeleton-bar {
  border-radius: 9999px;
  background: var(--border-color);
}

.skeleton-title {
  width: 38%;
  height: 6px;
}

.skeleton-line {
  width: 72%;
  height: 4px;
}

.skeleton-line.short {
  width: 52%;
}

.mock-page-badge {
  position: absolute;
  font-family: sans-serif;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  opacity: 0.5;
  pointer-events: none;
  user-select: none;
  transition: all 0.15s ease;
}

.mock-page-badge.pos-top-left {
  top: 6px;
  left: 8px;
}

.mock-page-badge.pos-top-right {
  top: 6px;
  right: 8px;
}

.mock-page-badge.pos-bottom-left {
  bottom: 6px;
  left: 8px;
}

.mock-page-badge.pos-bottom-right {
  bottom: 6px;
  right: 8px;
}
</style>
