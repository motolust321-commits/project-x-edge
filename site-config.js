/*
  PROJECT X//EDGE — ここだけ編集すれば公開内容を変更できます。

  画像の追加：
    1. assets/characters/ に PNG を置く（例: nanaya.png）
    2. 下の image: "" に "./assets/characters/nanaya.png" を入力

  ダウンロードボタンの有効化：
    1. GitHub の Releases にキャラZIPをアップロード
    2. ファイルのURLを downloadUrl: "" に貼り付け
    3. status: "準備中" を "公開中" に変更（配布可能な場合のみ）

  公開する前に、各ファイルの配布権限・利用条件をご確認ください。
*/
window.XEDGE_CONFIG = {
  characters: [
    {
      id: "nanaya", number: "01", name: "七夜エクストラ", english: "NANAYA EXTRA",
      type: "playable", category: "PLAYABLE CHARACTER", status: "公開中",
      description: "クレセント・ハーフ・フル・TLの4モードを選べます。TLではラピッドの切り替えも可能です。",
      features: ["HIGH-SPEED", "KNIFE COMBAT", "COMBO"],
      version: "R01", fileSize: "552.4 MiB", image: "./assets/characters/nanaya-r01-20261221.png", downloadUrl: "https://github.com/motolust321-commits/project-x-edge/releases/download/r01/Nanaya_Extra_R01.zip", accent: "cyan", motif: "七"
    },
    {
      id: "sanchan", number: "02", name: "さんちゃん", english: "SANCHAN",
      type: "playable", category: "ORIGINAL CHARACTER", status: "制作中",
      description: "銀白の髪と黒いゴシックセーラー。刀と拳の切り替え、トリックを活かした連続攻撃が特徴。",
      features: ["SWORD", "GAUNTLET", "TRICK"],
      version: "", fileSize: "", image: "", downloadUrl: "", accent: "violet", motif: "燦"
    },
    {
      id: "white-len", number: "03", name: "白レン", english: "WHITE LEN",
      type: "training", category: "TRAINING CHARACTER", status: "配布準備中",
      description: "コンボ動画や練習に使える、待機・ダウン動作中心のトレーニング向けキャラクター。",
      features: ["TRAINING", "VOICE", "DOWN"],
      version: "", fileSize: "", image: "", downloadUrl: "", accent: "ice", motif: "白"
    },
    {
      id: "black-len", number: "04", name: "黒レンエクストラ", english: "BLACK LEN EXTRA",
      type: "playable", category: "PLAYABLE CHARACTER", status: "公開中",
      description: "氷技とロンドでつなぐ近距離ファイター。ラピッドのON／OFFを選べます。",
      features: ["ICE", "RONDO", "COMBO"],
      version: "R01", fileSize: "239.7 MiB", image: "./assets/characters/blacklen-r01-20261221.png", downloadUrl: "https://github.com/motolust321-commits/project-x-edge/releases/download/r01/BlackLen_Extra_R01.zip", accent: "rose", motif: "黒"
    },
    {
      id: "tanjiro", number: "05", name: "竈門炭治郎", english: "TANJIRO KAMADO",
      type: "playable", category: "PLAYABLE CHARACTER", status: "公開中",
      description: "水の呼吸を軸にしたファイター。R01に追加する際は、ZIP内の data と external の両方を本体に統合してください。",
      features: ["WATER", "SWORD", "COMBO"],
      version: "R01", fileSize: "490.3 MiB", image: "./assets/characters/tanjiro-r01-20261221.png", downloadUrl: "https://github.com/motolust321-commits/project-x-edge/releases/download/r01/Tanjiro_R01.zip", accent: "ice", motif: "水"
    },
    {
      id: "yusuke", number: "06", name: "浦飯幽助EX", english: "YUSUKE URAMESHI EX",
      type: "playable", category: "PLAYABLE CHARACTER", status: "公開中",
      description: "霊丸とショットガンで戦うファイター。キャラ選択画面では「浦飯幽助」と表示されます。",
      features: ["SPIRIT GUN", "SHOTGUN", "COMBO"],
      version: "R01", fileSize: "773.9 MiB", image: "./assets/characters/yusuke-r01-20261221.png", downloadUrl: "https://github.com/motolust321-commits/project-x-edge/releases/download/r01/Urameshi_Yusuke_EX_R01.zip", accent: "cyan", motif: "霊"
    }
  ],
  updates: [
    { date: "2026.12.21", label: "R01", title: "4人の単体版で対戦前の読み込みを短縮", text: "七夜・黒レン・炭治郎・幽助EXの重複画像を共有し、画質とコマ数を維持しました。R01の対応パッド設定では、発動条件を満たすとLBでアークドライブ、RBでラストアークが出せます。" },
    { date: "2026.12.21", label: "R01", title: "炭治郎のライフバーと幽助EXの立ち待機を修正", text: "1対1で炭治郎の顔が枠からはみ出す不具合を修正しました。幽助EXは操作せずに待っていても通常の立ち待機を繰り返します。トップの顔アイコンから公開中の4人を選べます。" },
    { date: "2026.12.21", label: "R01", title: "4人の単体版と3キャラ入り本体を更新", text: "七夜・黒レン・炭治郎・幽助の被弾画像の指定を修正し、幽助の画像番号の重複を解消しました。本体の3人も更新済みです。幽助は単体版から追加できます。" },
    { date: "2026.12.18", label: "R01", title: "3キャラ入り本体と4人の単体版を公開", text: "七夜・黒レン・炭治郎と36ステージを収録。浦飯幽助EXは単体版を追加すると使えます。" },
    { date: "2026.11.22", label: "SITE", title: "PROJECT X//EDGE ダウンロードサイト、公開準備を開始", text: "サイトの初期版を制作。正式なキャラクター画像と配布ZIPへのリンクは順次追加予定です。" },
    { date: "2026.11.22", label: "ROSTER", title: "キャラクター紹介枠を4名分用意", text: "七夜エクストラ / さんちゃん / 白レン / 黒レンの紹介ページを準備しました。" }
  ]
};
