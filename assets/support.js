(() => {
  "use strict";
  const pages = {
    "zh-Hans": {
      title: "支持中心", home: "返回首页", games: "游戏", apps: "iPhone 应用", support: "使用帮助", privacy: "隐私政策",
      message: "请在下方选择产品，或来信告知产品名称、设备型号和遇到的问题。请勿附上个人隐私信息。",
      names: ["潮汐邮局", "星芽温室", "疾浪飞驰", "深夜小食堂", "末潮水族馆"]
    },
    "zh-Hant": {
      title: "支援中心", home: "返回首頁", games: "遊戲", apps: "iPhone App", support: "使用說明", privacy: "隱私權政策",
      message: "請在下方選擇產品，或來信告知產品名稱、裝置型號和遇到的問題。請勿附上個人資料。",
      names: ["潮汐郵局", "星芽溫室", "疾浪飛馳", "深夜小食堂", "末潮水族館"]
    },
    ja: {
      title: "サポート", home: "ホームに戻る", games: "ゲーム", apps: "iPhone アプリ", support: "使い方", privacy: "プライバシー",
      message: "製品を選ぶか、製品名、お使いの機種、お困りの内容をメールでお知らせください。個人情報は記載しないでください。",
      names: ["潮風郵便局", "星芽の温室", "Jetfin Rush", "夜ふけのお弁当屋", "潮の果ての水族館"]
    }
  };
  const lang = new URLSearchParams(location.search).get("lang");
  if (lang !== "en" && !Object.hasOwn(pages, lang)) return;
  document.querySelectorAll(".home,.brand").forEach(a => { a.search = "?lang=" + lang; });
  if (lang === "en") return;
  const text = pages[lang];
  document.documentElement.lang = lang;
  document.title = "AutoApp — " + text.title;
  document.querySelector("h1").textContent = text.title;
  document.querySelector("p").textContent = text.message;
  document.querySelectorAll(".home").forEach(a => { a.textContent = "← " + text.home; });
  document.querySelectorAll("h2").forEach((h, i) => { h.textContent = i ? text.apps : text.games; });
  document.querySelectorAll(".games h3").forEach((h, i) => { h.textContent = text.names[i]; });
  document.querySelectorAll(".games a").forEach(a => { a.search = "?lang=" + lang; });
  document.querySelectorAll(".links a:first-child").forEach(a => { a.textContent = text.support; });
  document.querySelectorAll(".links a:last-child,.policy").forEach(a => { a.textContent = text.privacy; });
})();
