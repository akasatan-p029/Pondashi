# ポン出しデッキ：iPhone のホーム画面に入れる手順

このフォルダの中身をインターネット上に置き、iPhone の Safari から「ホーム画面に追加」します。
一度開けば、その後は電波がなくても起動します。

## 1. GitHub Pages で公開する（無料・パソコンのブラウザ推奨）

1. https://github.com でアカウントを作ってログインする
2. 右上の「＋」→「New repository」
   - Repository name：`pondashi`（好きな英数字でOK）
   - Public を選ぶ（無料で Pages を使う場合）
   - 「Create repository」
3. 「uploading an existing file」を押し、このフォルダの中身 **6 ファイル** をまとめてドラッグする
   `index.html` `manifest.webmanifest` `sw.js` `icon-180.png` `icon-192.png` `icon-512.png`
   → 下の「Commit changes」
4. リポジトリの「Settings」→ 左の「Pages」
   - Source：「Deploy from a branch」
   - Branch：`main`、フォルダ：`/ (root)` →「Save」
5. 1〜2 分待つと、同じ画面の上に URL が出る
   `https://あなたのユーザー名.github.io/pondashi/`

> Public のリポジトリなので、URL を知っている人は画面を開けます。
> 読み込んだ音声や設定は各自の iPhone の中にだけ保存され、ネットには上がりません。

## 2. iPhone に入れる

1. iPhone の **Safari** で上の URL を開く（Chrome などでは不可）
2. 下の共有ボタン（□↑）→「ホーム画面に追加」→「追加」
3. ホーム画面の「ポン出し」アイコンから起動する（全画面で開きます）
4. 一度起動したら、機内モードで開き直してオフラインでも起動するか確認しておく

## 3. 使い始める前に

- 曲の読み込み：空き枠を押す →「ファイル」アプリから選ぶ
  （iPhone に曲を入れておくには、AirDrop や iCloud Drive で「ファイル」に保存）
- 音が出ないとき：マナーモードを解除するか、音量ボタンで音量を上げる
- 画面が消えないよう、本番前に「設定 > 画面表示と明るさ > 自動ロック」を「なし」にしておくと安心
- 本番中はアプリを前面に出したままにする（ホームに戻ると音が止まります）

## 注意

- 曲と設定は「ホーム画面のアイコン」の中に保存されます。Safari で開いた画面とは別物です。
- アイコンを削除すると、入れた曲と設定も消えます。
- MIDI 機器は使えません（iPhone の Safari が非対応のため）。Bluetooth キーボードは使えます。

## 画面を更新したいとき

GitHub の同じリポジトリで `index.html` を新しいものに上書きアップロードします。
次に電波のある場所でアイコンから開くと、新しい画面に切り替わります（反映されないときはもう一度開き直す）。
