# Changelog

このプロジェクトにおける主要な変更履歴をこのファイルに記録します。

フォーマットは [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) に基づいており、バージョニングは [Semantic Versioning](https://semver.org/spec/v2.0.0.html) に準拠しています。
各項目には対応する GitHub Pull Request や Issue へのリンクを記載し、開発者および AI エージェントが過去の変更内容と設計背景を迅速に参照できるようにしています。

## [Unreleased]
> **Status**: Unreleased (not yet tagged or published)

現時点で未リリースの変更はありません。

## [v1.7.0] - 2026-12-31
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.7.0`)

### Added
- **デザイン刷新・リアルタイムプレビュー**: モノクロ／スレート基調（Noir）の共通テーマ（`src/theme.ts`）を導入し、オプション画面に Favicon・ページ内バッジのリアルタイムプレビュー（`BadgePreview.vue`）を追加、あわせて拡張機能アイコンのデザインを洗練（[PR #19](https://github.com/sawarame/EnvIcon/pull/19), [Issue #18](https://github.com/sawarame/EnvIcon/issues/18)）

### Changed
- **UI テーマ調整**: 環境カード左端のカラーアクセントラインを撤去し、やわらかいクリーン調テーマおよびソフトグレー調のアクセントカラーへ調整

### Removed
- **編集取り消し機能**: オプション画面の各環境カード右上から「編集内容を取り消す」ボタン（`pi-undo`）および関連処理・多言語辞書キー（`undoChanges`）・仕様書記述を削除（[PR #21](https://github.com/sawarame/EnvIcon/pull/21), [Issue #20](https://github.com/sawarame/EnvIcon/issues/20)）

## [v1.6.1] - 2026-12-30
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.6.1) | Tag: `v1.6.1`)

### Added
- **パターン削除時の確認ダイアログ**: オプション画面の URL・ホスト名パターン一覧で入力済みの行を削除する際、PrimeVue の確認ダイアログを表示するよう追加（[PR #15](https://github.com/sawarame/EnvIcon/pull/15), [Issue #14](https://github.com/sawarame/EnvIcon/issues/14)）

### Changed
- **最後の1件パターン削除とルール件数表示**: 各環境カードの最後の1件の URL・ホスト名パターンを削除ボタンから初期状態の空行へリセット可能にし、ルール件数バッジのカウントを入力済み行のみに改善（[PR #17](https://github.com/sawarame/EnvIcon/pull/17), [Issue #16](https://github.com/sawarame/EnvIcon/issues/16)）

### Fixed
- **依存パッケージ更新**: `cross-spawn`、`glob`、`postcss-selector-parser`、`semver`、`terser` を最新バージョンへ更新

## [v1.6.0] - 2026-11-23
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.6.0) | Tag: `v1.6.0`)

### Added
- **多言語対応の拡張とブラウザ言語自動判定**: 英語・日本語に加え中国語（簡体字・繁体字）・韓国語の全5言語対応（`src/options/i18n.ts` および `package/_locales/`）と、ブラウザ言語をデフォルトとする自動判定・画面間リアルタイム同期を実装（[PR #13](https://github.com/sawarame/EnvIcon/pull/13), [Issue #12](https://github.com/sawarame/EnvIcon/issues/12)）

### Changed
- **ストア掲載資産整備**: 5言語対応に合わせた Chrome ウェブストア掲載用の説明文・画像・権限使用理由ドキュメントを整備

## [v1.5.2] - 2026-11-16
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.5.2) | Tag: `v1.5.2`)

### Fixed
- **ヘルプツアーのタブ自動切替とスクロール制御**: タブ化された環境カードで「バッジのカスタマイズ」ステップがフォーカスされない不具合をタブ自動連動で修正し、ステップ順序変更・スクロール量最適化・ツアー終了時のタブ状態復元を実装（[PR #11](https://github.com/sawarame/EnvIcon/pull/11)）

## [v1.5.1] - 2026-11-13
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.5.1) | Tag: `v1.5.1`)

### Changed
- **オプション画面のタブ方式 UI 刷新**: 環境設定カードを「URLパターン」「デザイン・表示設定」の2タブ構成へ刷新し、カードヘッダーのミニバッジ・ルール件数表示、トグル連動、コンテナ最大幅の最適化（`880px`）、および Composable 分離リファクタリングを実施（[PR #10](https://github.com/sawarame/EnvIcon/pull/10)）

## [v1.5.0] - 2026-11-07
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.5.0) | Tag: `v1.5.0`)

### Added
- **ポート番号・URL パス対応マッチングと SPA 遷移追従**: 通常パターンでの `hostname[:port][/path]` 指定・詳細度優先ルール・SPA 画面内 URL 遷移監視（`url_observer`）・ポップアップのパス/広域パターン一致時ロック表示を実装（[PR #8](https://github.com/sawarame/EnvIcon/pull/8)）
- **保存エラー時の不備理由ポップオーバー**: 保存ステータス表示（`SaveStatusIndicator`）へのホバー・フォーカス時に全7種の入力不備理由を表示するポップオーバーと構造化検証関数（`validateEnvironments`）を追加（[PR #9](https://github.com/sawarame/EnvIcon/pull/9)）

## [v1.4.1] - 2026-11-02
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.4.1) | Tag: `v1.4.1`)

### Changed
- **オンボーディングツアー管理の改善**: アクティブなツアーインスタンスの管理およびイベントハンドリングを強化（[PR #7](https://github.com/sawarame/EnvIcon/pull/7)）

## [v1.4.0] - 2026-11-01
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.4.0) | Tag: `v1.4.0`)

### Added
- **クイック操作ポップアップ**: ツールバーアイコンのポップアップ画面から、現在表示中サイトのワンクリック環境登録と全体／サイト単位の一時 OFF（セッション内保持）を操作できる機能を実装（[PR #6](https://github.com/sawarame/EnvIcon/pull/6)）

## [v1.3.15] - 2026-11-01
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.3.15) | Tag: `v1.3.15`)

### Changed
- **依存パッケージ更新**: アイコン生成用の `sharp` 依存バージョンを `^0.35.5` へ更新

## [v1.3.14] - 2026-09-20
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.3.14) | Tag: `v1.3.14`)

### Added
- **設定の自動保存機能**: オプション画面の設定変更時に自動保存する仕組みを実装し、手動の保存ボタンを廃止（[PR #5](https://github.com/sawarame/EnvIcon/pull/5)）
- **開発環境用 DEV バッジ付きアイコン**: 開発用アイコン SVG（`src/icon_dev.svg`）および `scripts/generate-icons.js` の `--dev` フラグを追加し、アイコン出力先を `package/icons/` へ統一（[PR #4](https://github.com/sawarame/EnvIcon/pull/4)）

### Fixed
- **アイコンパス変更に伴う不具合修正**: アイコン画像パスの変更に起因する表示・動作不具合を修正し、DEV バッジの視認性を調整

## [v1.3.13] - 2026-05-31
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.3.13) | Tag: `v1.3.13`)

### Added
- **自動公開ワークフロー**: Chrome ウェブストアへの自動公開用 GitHub Actions ワークフローを追加

### Fixed
- **存在しないタブ操作時のエラー修正**: `chrome.action` API 呼び出しへの `await` 追加と `chrome.tabs.get` での `chrome.runtime.lastError` チェックにより、`No tab with id: xxx` エラーを解消（[PR #3](https://github.com/sawarame/EnvIcon/pull/3), [Issue #2](https://github.com/sawarame/EnvIcon/issues/2)）

## [v1.3.12] - 2026-05-31
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.3.12`)

### Added
- **URL パターン単位の有効/無効切り替え**: 各ホスト名パターンに個別の有効状態（`enabled`）を追加
- **インポート時の確認ダイアログ**: 設定インポート時に確認ダイアログを表示する機能を追加

### Changed
- **パッケージ構成整理**: 配布パッケージディレクトリを `EnvIcon/` から `package/` へリネームし、パッケージ名を `envicon` に統一

## [v1.3.11] - 2026-05-18
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.3.11`)

### Changed
- **ドキュメント・ストア説明文の拡充**: 仕様・技術スタックドキュメントおよびストア説明文テンプレートを整備

### Fixed
- **ツールバーアイコン更新エラー修正**: アイコンパス参照の修正およびアクションアイコン更新時のエラーハンドリングを改善

## [v1.3.10] - 2026-05-16
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.3.10`)

### Added
- **ツールバーアイコンへの環境バッジ表示**: 現在のタブが一致する環境に応じて拡張機能のツールバーアイコンへバッジを表示する機能を追加

### Changed
- **Favicon 書き換えの堅牢化**: Favicon 取得・書き換え時のエラーリカバリと安定性を強化し、依存パッケージ（`fast-uri`, `postcss`）を更新

## [v1.3.9] - 2026-05-09
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.3.9`)

### Added
- **ツアー完了案内ステップ**: オプション画面のオンボーディングツアーに最終案内ステップのメッセージを追加

## [v1.3.8] - 2026-04-29
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.3.8`)

### Changed
- **Favicon リンク検証・キャッシュ改善**: Favicon の `<link>` 要素検証およびキャッシュ判定ロジックを強化

## [v1.3.7] - 2026-04-26
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.3.7`)

### Added
- **環境削除の確認ダイアログと環境名編集**: 環境削除前の確認ダイアログおよび環境名の編集機能を追加
- **保存キーボードショートカット**: キーボードショートカットによる設定保存機能を追加
- **DevTools コンソール出力とストア画像**: 現在環境のコンソール出力および日英ストア用画像を整備

## [v1.3.6] - 2026-04-25
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.3.6`)

### Added
- **DevTools コンソールログ出力機能**: 一致した環境情報をブラウザの DevTools コンソールへ出力する機能を追加

### Changed
- **環境名入力の操作性改善**: 環境名入力欄のフォーカス制御および入力構造を改善

## [v1.3.5] - 2026-04-24
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.3.5`)

### Added
- **編集内容の取り消し機能**: 環境設定の編集内容を取り消す機能と対応する多言語ラベルを追加

## [v1.3.4] - 2026-04-24
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.3.4`)

### Added
- **ダークモード対応**: CSS 変数を用いたダークモードテーマおよび切り替え機能を追加

### Changed
- **言語選択 UI の改善**: 言語選択をダイアログ形式から `TieredMenu` 形式へ変更

## [v1.3.3] - 2026-04-21
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.3.3`)

### Added
- **設定のエクスポート／インポート**: ヘッダーのオーバーレイメニューから環境設定をエクスポート・インポートできる機能を追加

### Changed
- **言語選択メニューの整理**: 言語選択をメニューから開くダイアログ形式へ移動

### Fixed
- **ツアー時の自動スクロールずれ修正**: 固定配置ボタンに対する Intro.js の自動スクロールを無効化し表示ずれを防止

## [v1.3.2] - 2026-04-19
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.3.2`)

### Changed
- **拡張機能説明文・ストアメタデータの洗練**: 拡張機能の説明文とストア掲載用メタデータを改善

## [v1.3.1] - 2026-04-19
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.3.1`)

### Changed
- **オプション画面 UI 微調整**: ホスト名リストのドラッグハンドルアイコンをバーアイコンへ変更し、URL チェッカー結果領域の余白・最小高さを調整

## [v1.3.0] - 2026-04-18
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.3.0) | Tag: `v1.3.0`)

### Added
- **PrimeVue UI 刷新と入力バリデーション**: `EnvSection`・`HostnameList` を PrimeVue コンポーネントへ刷新し、バッジ色・フチ色・文字サイズのバリデーションおよびツアーの追加ステップを実装

### Fixed
- **Intro.js オーバーレイの描画不具合修正**: ツアー中の `z-index` 干渉（sticky 要素の描画崩れ）およびターゲットセレクターを修正

## [v1.2.8] - 2026-04-16
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.2.8`)

### Added
- **オンボーディングツアー導入**: `intro.js` を用いた初回操作チュートリアルと多言語対応を追加

## [v1.2.7] - 2026-04-15
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.2.7`)

### Added
- **動的 Favicon 変更への自動追従**: `MutationObserver` と定期チェックにより、ページ側で Favicon が動的変更された場合もオーバーレイを再適用するよう強化
- **ライセンス・配布情報**: MIT ライセンス（`LICENSE`）および Microsoft Edge Add-ons 向けインストール案内を追加

### Changed
- **アイコン画質向上**: 拡張機能アイコンの解像度・描画品質を改善し、STG ライン幅を修正

## [v1.2.6] - 2026-04-14
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.2.6`)

### Added
- **アイコン自動生成スクリプト**: マスター SVG（`src/icon.svg`）から各サイズの PNG アイコンを生成する `scripts/generate-icons.js` を追加

## [v1.2.5] - 2026-04-14
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.2.5`)

### Added
- **マニフェスト多言語対応（`_locales`）**: 英語・日本語の `messages.json` を追加し、`manifest.json` の拡張機能名・説明文をローカライズ

## [v1.2.4] - 2026-04-10
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.2.4`)

### Added
- **環境ごとの機能 ON/OFF トグル**: 各環境設定で Favicon バッジ表示とページ内バッジ表示を個別に切り替えられるスイッチを追加

## [v1.2.3] - 2026-04-08
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.2.3`)

### Added
- **URL チェッカー機能**: 任意の URL がどの環境に一致するか事前検証できる URL チェッカーをオプション画面に追加

## [v1.2.2] - 2026-04-07
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.2.2`)

### Added
- **ページ内バッジ表示機能**: Web ページの四隅に半透明の環境識別バッジを表示する機能を追加

### Fixed
- **Favicon URL 解決の修正**: Favicon URL のパス解決処理を修正し、ホスト名マッチングロジックを共通ユーティリティへ集約

## [v1.2.1] - 2026-04-07
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.2.1`)

### Added
- **Vue 3 コンポーネントの多言語化**: Vue 3 移行後のオプション画面コンポーネントに日英多言語対応を追加

## [v1.2.0] - 2026-04-05
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.2.0`)

### Changed
- **オプション画面の Vue 3 移行**: オプション設定画面を直接 DOM 操作から Vue 3 Composition API コンポーネント構成（`App.vue`、`EnvSection.vue`、`HostnameList.vue`、`Toast.vue`）へ全面リファクタリング（[PR #1](https://github.com/sawarame/EnvIcon/pull/1)）

## [v1.1.3] - 2026-04-05
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.1.3) | Tag: `v1.1.3`)

### Added
- **環境名バリデーションと新規追加時の体験改善**: 環境名の入力検証・文字数上限、新規追加時のデフォルト名と自動スムーススクロールを追加

### Changed
- **環境セクション UI のカード化**: 環境セクションをカードデザインと円形削除ボタンへ刷新し、多言語キーを拡充

## [v1.1.2] - 2026-04-04
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.1.2) | Tag: `v1.1.2`)

### Changed
- **Favicon 取得・更新ロジックの改善**: サイト本来の Favicon 取得精度および書き換え更新処理を強化

## [v1.1.1] - 2026-04-04
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.1.1`)

### Added
- **環境名を含む多言語対応の強化**: 言語別翻訳ユーティリティおよび環境名の多言語表示を実装

### Fixed
- **セクション区切りの視認性改善**: 環境セクション間に区切り線を追加

## [v1.1.0] - 2026-04-04
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.1.0) | Tag: `v1.1.0`)

### Changed
- **環境設定の動的配列化**: 固定定義だった環境設定を柔軟な `EnvironmentConfig` 配列へ移行し、カスタム環境追加の基盤を整備

## [v1.0.7] - 2026-04-04
> **Status**: Tagged only — not yet published as a GitHub Release (Tag: `v1.0.7`)

### Changed
- **トースト通知コンポーネント導入**: 保存フィードバックの簡易テキスト表示をトースト通知へ置き換え、`SPEC.md` を更新

## [v1.0.6] - 2026-04-04
> **Status**: Released ([GitHub Release](https://github.com/sawarame/EnvIcon/releases/tag/v1.0.6) | Tag: `v1.0.6`)

### Added
- **初期機能セット**: 環境ごとの複数ホスト名・URL 形式・正規表現マッチング、ドラッグ＆ドロップによる優先順並び替え、カスタムバッジ文字・文字色・フチ色設定、重複パターン検証、未保存状態判定、日英多言語対応、およびタグ自動作成ワークフローを導入

[Unreleased]: https://github.com/sawarame/EnvIcon/compare/v1.7.0...HEAD
[v1.7.0]: https://github.com/sawarame/EnvIcon/compare/v1.6.1...v1.7.0
[v1.6.1]: https://github.com/sawarame/EnvIcon/compare/v1.6.0...v1.6.1
[v1.6.0]: https://github.com/sawarame/EnvIcon/compare/v1.5.2...v1.6.0
[v1.5.2]: https://github.com/sawarame/EnvIcon/compare/v1.5.1...v1.5.2
[v1.5.1]: https://github.com/sawarame/EnvIcon/compare/v1.5.0...v1.5.1
[v1.5.0]: https://github.com/sawarame/EnvIcon/compare/v1.4.1...v1.5.0
[v1.4.1]: https://github.com/sawarame/EnvIcon/compare/v1.4.0...v1.4.1
[v1.4.0]: https://github.com/sawarame/EnvIcon/compare/v1.3.15...v1.4.0
[v1.3.15]: https://github.com/sawarame/EnvIcon/compare/v1.3.14...v1.3.15
[v1.3.14]: https://github.com/sawarame/EnvIcon/compare/v1.3.13...v1.3.14
[v1.3.13]: https://github.com/sawarame/EnvIcon/compare/v1.3.12...v1.3.13
[v1.3.12]: https://github.com/sawarame/EnvIcon/compare/v1.3.11...v1.3.12
[v1.3.11]: https://github.com/sawarame/EnvIcon/compare/v1.3.10...v1.3.11
[v1.3.10]: https://github.com/sawarame/EnvIcon/compare/v1.3.9...v1.3.10
[v1.3.9]: https://github.com/sawarame/EnvIcon/compare/v1.3.8...v1.3.9
[v1.3.8]: https://github.com/sawarame/EnvIcon/compare/v1.3.7...v1.3.8
[v1.3.7]: https://github.com/sawarame/EnvIcon/compare/v1.3.6...v1.3.7
[v1.3.6]: https://github.com/sawarame/EnvIcon/compare/v1.3.5...v1.3.6
[v1.3.5]: https://github.com/sawarame/EnvIcon/compare/v1.3.4...v1.3.5
[v1.3.4]: https://github.com/sawarame/EnvIcon/compare/v1.3.3...v1.3.4
[v1.3.3]: https://github.com/sawarame/EnvIcon/compare/v1.3.2...v1.3.3
[v1.3.2]: https://github.com/sawarame/EnvIcon/compare/v1.3.1...v1.3.2
[v1.3.1]: https://github.com/sawarame/EnvIcon/compare/v1.3.0...v1.3.1
[v1.3.0]: https://github.com/sawarame/EnvIcon/compare/v1.2.8...v1.3.0
[v1.2.8]: https://github.com/sawarame/EnvIcon/compare/v1.2.7...v1.2.8
[v1.2.7]: https://github.com/sawarame/EnvIcon/compare/v1.2.6...v1.2.7
[v1.2.6]: https://github.com/sawarame/EnvIcon/compare/v1.2.5...v1.2.6
[v1.2.5]: https://github.com/sawarame/EnvIcon/compare/v1.2.4...v1.2.5
[v1.2.4]: https://github.com/sawarame/EnvIcon/compare/v1.2.3...v1.2.4
[v1.2.3]: https://github.com/sawarame/EnvIcon/compare/v1.2.2...v1.2.3
[v1.2.2]: https://github.com/sawarame/EnvIcon/compare/v1.2.1...v1.2.2
[v1.2.1]: https://github.com/sawarame/EnvIcon/compare/v1.2.0...v1.2.1
[v1.2.0]: https://github.com/sawarame/EnvIcon/compare/v1.1.3...v1.2.0
[v1.1.3]: https://github.com/sawarame/EnvIcon/compare/v1.1.2...v1.1.3
[v1.1.2]: https://github.com/sawarame/EnvIcon/compare/v1.1.1...v1.1.2
[v1.1.1]: https://github.com/sawarame/EnvIcon/compare/v1.1.0...v1.1.1
[v1.1.0]: https://github.com/sawarame/EnvIcon/compare/v1.0.7...v1.1.0
[v1.0.7]: https://github.com/sawarame/EnvIcon/compare/v1.0.6...v1.0.7
[v1.0.6]: https://github.com/sawarame/EnvIcon/releases/tag/v1.0.6
