(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const hero = $(".hero");
  const cards = all(".game");
  const dots = all(".dots button");
  const dialog = $("dialog");
  const language = $(".locale select");
  const music = $("#music");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const strings = {
    en: {
      updates: "What’s new", browserBuild: "Free on the web", mobile: "iPhone & Android · In testing",
      ios: "iPhone · In development", android: "Android · Test build",
      code: "EN", language: "Language", prev: "Previous game", next: "Next game", close: "Close", music: "Music",
      cards: {
        Tidepost: ["Tidepost", "90 levels",
          "Sail from island to island, collect every letter and find the lighthouse in 90 seaside puzzles.",
          "Swipe to sail. Your boat stops at a reef, a golden buoy or the edge of the map. Collect every letter and come to a stop at the lighthouse."],
        LumaSprout: ["LumaSprout", "90 levels",
          "Turn the pipes to bring moonlight to six star flowers in a magical greenhouse.",
          "Tap a pipe or bud to rotate it a quarter turn. Reach every tile with moonlight and connect every open end. Orange dots show where to look next."],
        JetfinRush: ["Jetfin Rush", "60 races",
          "Take on a computer rival in 60 free races. When the ramp lights up, tap Jump for a midair bonus.",
          "Tap left or right or swipe to change lanes. Line up with the ring and tap Jump when the ramp lights up. A perfect jump gives you a boost to pass your computer rival. Hit every ring without a crash for three stars."],
        MidnightBento: ["Midnight Bento", "60 nights",
          "Join a ginger cat on the night shift. Pack a perfect bento for each hungry guest.",
          "Pick a guest and tap the foods on their ticket. While a hot dish cooks, start the other order. Serve both boxes before your guests lose patience for a perfect score."],
        Aftertide: ["Aftertide Aquarium", "Chapter 1",
          $(".intro").textContent,
          "Tap two matching parts or drag them together. Tap the gold button when each order is ready. Choose who gets the first cup after order two. Finish all six to light the whale sign. Play in English, Japanese or Simplified Chinese."]
      }
    },
    "zh-Hans": {
      updates: "本期更新", browserBuild: "免费网页版", mobile: "iPhone 和 Android 测试版",
      ios: "iPhone 开发版", android: "Android 测试版",
      code: "简中", language: "语言", title: "AutoApp — 免费网页小游戏与 iPhone 应用",
      prev: "上一款游戏", next: "下一款游戏", close: "关闭", music: "音乐", skip: "跳到游戏",
      games: "游戏", apps: "应用", support: "支持", featured: "精选游戏", play: "开始游戏", how: "玩法介绍",
      browser: "网页小游戏", surprise: "随机选一款", Puzzle: "益智", Racing: "竞速", Cooking: "料理", Merge: "合成",
      free: "免费玩，无需下载。", menu: "四款游戏合辑 · 14 种语言", iphone: "iPhone 应用",
      privacy: "隐私政策", web: "网页版", need: "需要帮忙？", help: "查看游戏攻略、应用常见问题，或直接联系开发者。",
      center: "支持中心", gameHelp: "支持与隐私", contact: "联系我们", more: "更多", tools: "开发工具", services: "咨询服务",
      autochoice: "午饭吃什么，周末去哪儿？把选项放上转盘，转一下就有答案，还能回看之前的结果。",
      daysuntil: "倒数下一个生日，或记录相识的天数。重要的日子在主屏幕小组件上一眼可见。",
      focusflow: "按项目记录专注时间。重新打开应用，计时器会恢复到运行或暂停状态。",
      habithash: "每天打卡，点亮习惯日历，把一路积累的进步做成卡片分享。",
      promptvault: "收藏常用的 AI 提示词，按标签快速查找，把喜欢的写法存成可复用的模板。",
      waternow: "轻点一下记录饮品，设置喝水提醒，随时查看离每日目标还有多远。",
      altitudenow: "通过支持机型的内置气压计，记录爬升高度、相对海拔与气压变化。",
      thankslate: "把收款二维码做成精美卡片，分享给客人，或打印成海报。",
      cards: {
        Tidepost: ["潮汐邮局", "90 关", "和狐狸船长一起挑战 90 关。划船穿过群岛，收齐所有信件，再到灯塔靠岸。", "向上下左右滑动，小船会在礁石前、金色浮标上或海图边缘停下。收齐所有信件，最后让小船停在灯塔上。"],
        LumaSprout: ["星芽温室", "90 关", "旋转星光管道，把月光引入温室，唤醒六种沉睡的星花。", "轻点管道或花苞，让它顺时针旋转 90 度。把月光引到每一个格子，接好所有管口。橙色圆点会标出没接好的地方。"],
        JetfinRush: ["疾浪飞驰", "60 场", "与电脑对手同场竞速，免费挑战 60 场。跳台亮起时按「起跳」，争夺空中奖励！", "轻点左右两侧或横滑换道。对准光环，跳台亮起时按「起跳」拿空中奖励。完美起跳还能加速，趁机超越电脑对手。避开红色障碍、穿过全部光环，零碰撞冲线就能拿到三星。"],
        MidnightBento: ["深夜小食堂", "60 晚", "和橘猫一起经营深夜食堂，给每位晚归的客人装一份暖心便当。", "选一位客人，按订单点选食物。热菜会自动烹调，等待时可以先装另一份便当。在客人失去耐心前准确上菜，就能拿到满分。"],
        Aftertide: ["末潮水族馆", "第一章", "船队把你留在了淹没的城市。合成零件，修好水族馆。第一杯淡水，你会递给谁？", "轻点两件相同的零件，或把它们拖到一起。备齐后点金色按钮提交。第二单完成后，选择把第一杯水递给谁。完成六单，点亮鲸灯。游戏支持简体中文、日语和英语。"]
      }
    },
    "zh-Hant": {
      updates: "本期更新", browserBuild: "免費網頁版", mobile: "iPhone 和 Android 測試版",
      ios: "iPhone 開發版", android: "Android 測試版",
      code: "繁中", language: "語言", title: "AutoApp — 免費網頁小遊戲與 iPhone App",
      prev: "上一款遊戲", next: "下一款遊戲", close: "關閉", music: "音樂", skip: "跳到遊戲",
      games: "遊戲", apps: "App", support: "支援", featured: "精選遊戲", play: "開始遊戲", how: "玩法介紹",
      browser: "網頁小遊戲", surprise: "隨機挑一款", Puzzle: "益智", Racing: "競速", Cooking: "料理", Merge: "合成",
      free: "免費玩，無須下載。", menu: "四款遊戲合輯 · 14 種語言", iphone: "iPhone App",
      privacy: "隱私權政策", web: "網頁版", need: "需要幫忙嗎？", help: "查看遊戲攻略、App 常見問題，或直接聯絡開發者。",
      center: "支援中心", gameHelp: "支援與隱私權", contact: "聯絡我們", more: "更多", tools: "開發工具", services: "諮詢服務",
      autochoice: "午餐吃什麼，週末去哪裡？把選項放上轉盤，轉一下就有答案，還能回顧之前的結果。",
      daysuntil: "倒數下一個生日，或記錄相識的天數。重要的日子在主畫面小工具上一目了然。",
      focusflow: "依專案記錄專注時間。重新開啟 App，計時器會恢復到執行或暫停狀態。",
      habithash: "每天打卡，點亮習慣日曆，把一路累積的進步做成卡片分享。",
      promptvault: "收藏常用的 AI 提示詞，依標籤快速搜尋，把喜歡的寫法存成可重複使用的範本。",
      waternow: "輕點一下記錄飲品，設定喝水提醒，隨時查看離每日目標還有多遠。",
      altitudenow: "透過支援機型的內建氣壓計，記錄爬升高度、相對海拔與氣壓變化。",
      thankslate: "把收款 QR Code 做成精美卡片，分享給客人，或列印成海報。",
      cards: {
        Tidepost: ["潮汐郵局", "90 關", "和狐狸船長一起挑戰 90 關。划船穿過群島，收齊所有信件，再到燈塔靠岸。", "上下左右滑動，小船會在礁石前、金色浮標上或海圖邊緣停下。收齊所有信件，最後讓小船停在燈塔上。"],
        LumaSprout: ["星芽溫室", "90 關", "轉動星光管道，把月光引入溫室，喚醒六種沉睡的星花。", "輕點管道或花苞，讓它順時針旋轉 90 度。把月光引到每個格子，接好所有管口。橘色圓點會標出沒接好的地方。"],
        JetfinRush: ["疾浪飛馳", "60 場", "與電腦對手同場競速，免費挑戰 60 場。跳台亮起時按「起跳」，爭奪空中獎勵！", "輕點左右兩側或橫滑換道。對準光環，跳台亮起時按「起跳」拿空中獎勵。完美起跳還能加速，趁機超越電腦對手。避開紅色障礙、穿過全部光環，零碰撞衝線就能拿到三星。"],
        MidnightBento: ["深夜小食堂", "60 晚", "和橘貓一起經營深夜食堂，為每位晚歸的客人裝一份暖心便當。", "選一位客人，依訂單點選食物。熱菜會自動烹調，等待時可以先裝另一份便當。在客人失去耐心前正確上菜，就能拿到滿分。"],
        Aftertide: ["末潮水族館", "第一章", "船隊把你留在了淹沒的城市。合成零件，修好水族館。第一杯淡水，你會遞給誰？", "輕點兩件相同的零件，或把它們拖曳到一起。備齊後點金色按鈕提交。第二張訂單完成後，選擇把第一杯水遞給誰。完成六張訂單，點亮鯨燈。遊戲支援簡體中文、日文和英文。"]
      }
    },
    ja: {
      updates: "新着情報", browserBuild: "無料ブラウザ版", mobile: "iPhone・Android テスト版",
      ios: "iPhone 開発版", android: "Android テスト版",
      code: "日本語", language: "言語", title: "AutoApp — 無料ブラウザゲームと iPhone アプリ",
      prev: "前のゲーム", next: "次のゲーム", close: "閉じる", music: "音楽", skip: "ゲームへ移動",
      games: "ゲーム", apps: "アプリ", support: "サポート", featured: "おすすめのゲーム", play: "今すぐ遊ぶ", how: "遊び方",
      browser: "ブラウザゲーム", surprise: "おまかせ", Puzzle: "パズル", Racing: "レース", Cooking: "料理", Merge: "マージ",
      free: "ダウンロード不要で無料で遊べます。", menu: "14言語で遊べるゲーム4本", iphone: "iPhone アプリ",
      privacy: "プライバシー", web: "ウェブ版", need: "お困りですか？", help: "ゲームの遊び方やアプリのよくある質問、お問い合わせ先をご案内します。",
      center: "サポートを見る", gameHelp: "サポートとプライバシー", contact: "お問い合わせ", more: "その他", tools: "開発ツール", services: "開発相談",
      autochoice: "今日のランチも週末の予定も、選択肢を入れてルーレットで決定。過去の結果も見返せます。",
      daysuntil: "誕生日までの残り日数も、記念日からの経過日数も、ホーム画面のウィジェットで確認できます。",
      focusflow: "プロジェクトごとに集中時間を記録。アプリを開き直すと、計測中や一時停止中のタイマーが復元されます。",
      habithash: "習慣を続けた日に印を付けると、マスが少しずつ埋まります。成果はカードにしてシェアできます。",
      promptvault: "よく使う AI プロンプトを保存してタグで検索。お気に入りはテンプレートにして再利用できます。",
      waternow: "飲んだ量をワンタップで記録。リマインダーを設定して、今日の目標まであとどれくらいか確認できます。",
      altitudenow: "対応する iPhone の内蔵気圧計で、登った高さや相対高度、気圧の変化を記録します。",
      thankslate: "お支払い用の QR コードを、共有用のカードや印刷用のポスターに仕上げます。",
      cards: {
        Tidepost: ["潮風郵便局", "全90ステージ", "小さな船で島をめぐり、手紙を集めて灯台へ。キツネと一緒に90の海のパズルを解こう。", "上下左右にスワイプで出航。船は岩礁の手前、金色のブイ、海図の端で止まります。手紙をすべて集めて、灯台のマスで止まればクリアです。"],
        LumaSprout: ["星芽の温室", "全90ステージ", "パイプを回して温室に月の光を届け、6種類の星の花を咲かせよう。", "パイプやつぼみをタップすると時計回りに90度回転します。すべてのマスに光を届けて、管の先を残さずつなぎましょう。オレンジの点が目印です。"],
        JetfinRush: ["Jetfin Rush", "全60レース", "CPUと競う全60レースが無料。ジャンプ台が光ったら「ジャンプ」で空中ボーナスを狙おう！", "左右をタップするか横にスワイプしてレーンを変更。リングに狙いを定め、ジャンプ台が光ったら「ジャンプ」で空中ボーナスを獲得。タイミングぴったりの加速でCPUを抜こう。障害物にぶつからず、全リングをくぐってゴールすると星3つです。"],
        MidnightBento: ["夜ふけのお弁当屋", "全60夜", "茶トラと営む夜のお弁当屋さん。お腹をすかせたお客さんに、できたてのお弁当を届けよう。", "お客さんを選び、注文票の料理をタップ。温かい料理ができるまでに、もう一つのお弁当を詰めましょう。お客さんを待たせすぎず、間違えずに渡せば満点です。"],
        Aftertide: ["潮の果ての水族館", "第1章", "船団に置き去りにされたあなた。部品を組み合わせて水族館を直そう。最初の一杯は、誰に渡す？", "同じ部品を2つタップするか、ドラッグで重ねます。準備ができたら金色のボタンで報告。2件目を終えたら、最初の一杯を渡す相手を選びます。6件の依頼をこなして、クジラ灯をともそう。ゲームは日本語、英語、簡体字中国語に対応しています。"]
      }
    }
  };

  // The English page, game URLs and artwork remain usable without scripts.
  strings.en.title = document.title;
  const copy = all("[data-t]");
  copy.forEach(el => { strings.en[el.dataset.t] = el.textContent; });
  const browser = navigator.language.toLowerCase();
  const detected = browser.startsWith("zh") ? (/tw|hant|hk|mo/.test(browser) ? "zh-Hant" : "zh-Hans")
    : browser.startsWith("ja") ? "ja" : "en";
  const requested = new URLSearchParams(location.search).get("lang");
  let locale = Object.hasOwn(strings, requested) ? requested : detected;
  let current = cards.findIndex(card => card.dataset.game === hero.dataset.game);

  function feature(index, animate = true) {
    current = (index + cards.length) % cards.length;
    const card = cards[current];
    const id = card.dataset.game;
    const [name, , intro] = strings[locale].cards[id];
    const art = card.querySelector("img").getAttribute("src");
    hero.dataset.game = id;
    $(".scene source").srcset = art;
    $(".scene img").src = card.dataset.wide || art;
    $("h1").textContent = name;
    $(".intro").textContent = intro;
    $(".hero .play").href = card.querySelector("a").href;
    dots.forEach((dot, i) => dot.setAttribute("aria-pressed", i === current));
    if (animate && !reduced.matches) {
      hero.querySelector("[aria-live]").animate([{opacity: .45, transform: "translateY(6px)"}, {opacity: 1, transform: "none"}], 240);
    }
  }

  // Keep the store links and the development notes separate. Each panel
  // stays open when switching languages, including on a narrow screen.
  const updates = [];
  for (const card of all(".game, .app")) {
    const id = card.dataset.app || card.dataset.game.toLowerCase();
    const notes = window.studioUpdates?.[id];
    if (!notes) continue;
    const button = document.createElement("button");
    button.className = "updates";
    button.type = "button";
    const panel = document.createElement("dl");
    panel.className = "update-notes";
    panel.id = "update-" + id;
    panel.hidden = true;
    button.setAttribute("aria-controls", panel.id);
    button.setAttribute("aria-expanded", "false");
    button.onclick = () => {
      panel.hidden = !panel.hidden;
      button.setAttribute("aria-expanded", !panel.hidden);
    };
    const links = card.querySelector(".links");
    if (links) links.prepend(button);
    else card.append(button);
    card.append(panel);
    updates.push(text => {
      button.textContent = text.updates;
      button.setAttribute("aria-label", text.updates + " · " + card.querySelector("h3").textContent);
      panel.replaceChildren();
      for (const [platform, translations] of Object.entries(notes)) {
        const label = document.createElement("dt");
        const description = document.createElement("dd");
        label.textContent = text[platform === "web" ? "browserBuild" : platform];
        description.textContent = translations[locale];
        panel.append(label, description);
      }
    });
  }

  function translate() {
    const text = strings[locale];
    document.documentElement.lang = language.value = locale;
    document.title = text.title;
    $("#language").textContent = text.code;
    $(".music-label").textContent = text.music;
    language.setAttribute("aria-label", text.language);
    copy.forEach(el => { el.textContent = text[el.dataset.t]; });
    ["prev", "next", "close"].forEach(key => $("." + key).setAttribute("aria-label", text[key]));
    hero.setAttribute("aria-label", text.featured);
    cards.forEach((card, i) => {
      const [name, count] = text.cards[card.dataset.game];
      card.querySelector("h3").textContent = name;
      card.querySelector(".count").textContent = count;
      card.querySelector(".info").setAttribute("aria-label", text.how + " · " + name);
      dots[i].setAttribute("aria-label", name);
    });
    updates.forEach(update => update(text));
    $(".menu-link").hash = locale;
    all(".brand").forEach(a => { a.search = "?lang=" + locale; });
    $(".help-link").search = "?lang=" + locale;
    feature(current, false);
  }

  function showGuide(card) {
    const id = card.dataset.game;
    const [name, , , guide] = strings[locale].cards[id];
    dialog.dataset.game = id;
    $("dialog img").src = card.querySelector("img").src;
    $("#guide-title").textContent = name;
    $(".guide p").textContent = guide;
    $(".guide .play").href = card.querySelector("a").href;
    $(".policy").href = id.toLowerCase() + ".html?lang=" + locale + "#support";
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  $(".close").onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  };
  $(".how").onclick = () => showGuide(cards[current]);
  cards.forEach(card => { card.querySelector(".info").onclick = () => showGuide(card); });
  let lastPick = -1;
  $(".surprise").onclick = () => {
    const choices = cards.filter((_, i) => i !== lastPick);
    const pick = choices[Math.floor(Math.random() * choices.length)];
    lastPick = cards.indexOf(pick);
    showGuide(pick);
  };

  dots.forEach((dot, index) => { dot.onclick = () => feature(index); });
  $(".prev").onclick = () => feature(current - 1);
  $(".next").onclick = () => feature(current + 1);
  hero.onkeydown = event => {
    if (event.key === "ArrowLeft") feature(current - 1);
    if (event.key === "ArrowRight") feature(current + 1);
  };
  let swipe;
  hero.addEventListener("touchstart", event => {
    swipe = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  hero.addEventListener("touchend", event => {
    if (!swipe) return;
    const dx = event.changedTouches[0].clientX - swipe.clientX;
    const dy = event.changedTouches[0].clientY - swipe.clientY;
    if (Math.abs(dx) > Math.max(48, 1.5 * Math.abs(dy))) feature(current + (dx < 0 ? 1 : -1));
    swipe = null;
  }, {passive: true});

  if (window.studioMusic && (window.AudioContext || window.webkitAudioContext)) {
    music.hidden = false;
    music.onclick = () => window.studioMusic.toggle();
    window.addEventListener("musicchange", e => music.setAttribute("aria-pressed", e.detail));
  }
  language.onchange = () => {
    locale = language.value;
    const url = new URL(location.href);
    url.searchParams.set("lang", locale);
    history.replaceState(null, "", url);
    translate();
  };
  $(".locale").hidden = false;
  translate();
  document.documentElement.classList.add("interactive");

  const links = all(".top nav a");
  function markSection() {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
    const active = atBottom ? links.at(-1) : [...links].reverse().find(a => $(a.hash).getBoundingClientRect().top < innerHeight * .32) || links[0];
    links.forEach(a => {
      if (a === active) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", markSection, {passive: true});
  markSection();
  const more = $("details");
  document.addEventListener("click", e => { if (!more.contains(e.target)) more.open = false; });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && more.open) {
      more.open = false;
      $("summary").focus();
    }
  });
})();
