(function (global) {
  "use strict";

  var LANG_KEY = "pixel-grug-lang";
  var SUPPORTED = ["ko", "en", "ja"];

  var friendsByLang = {
    ko: [
      { img: "assets/hero-dragon.png", name: "🐉 작은 용", quote: "today small step become tomorrow mountain", alt: "오늘의 픽셀 친구, 꽃을 든 아기 용" },
      { img: "assets/char-fox.png", name: "🦊 작은 여우", quote: "kind word grow biggest tree", alt: "오늘의 픽셀 친구, 작은 여우" },
      { img: "assets/char-spacecat.png", name: "🚀 우주 고양이", quote: "brave hearts start with small steps", alt: "오늘의 픽셀 친구, 우주 고양이" },
      { img: "assets/char-robot.png", name: "🤖 로봇 가드너", quote: "grow slow, bloom sure", alt: "오늘의 픽셀 친구, 로봇 가드너" },
      { img: "assets/char-slime.png", name: "🟢 모험 슬라임", quote: "small joy make a big smile", alt: "오늘의 픽셀 친구, 모험 슬라임" },
      { img: "assets/char-cloudwhale.png", name: "☁️ 구름 고래", quote: "float light, dream big", alt: "오늘의 픽셀 친구, 구름 고래" },
    ],
    en: [
      { img: "assets/hero-dragon.png", name: "🐉 Baby Dragon", quote: "today small step become tomorrow mountain", alt: "Today's pixel friend, baby dragon with a flower" },
      { img: "assets/char-fox.png", name: "🦊 Small Fox", quote: "kind word grow biggest tree", alt: "Today's pixel friend, small fox" },
      { img: "assets/char-spacecat.png", name: "🚀 Space Cat", quote: "brave hearts start with small steps", alt: "Today's pixel friend, space cat" },
      { img: "assets/char-robot.png", name: "🤖 Robot Gardener", quote: "grow slow, bloom sure", alt: "Today's pixel friend, robot gardener" },
      { img: "assets/char-slime.png", name: "🟢 Adventure Slime", quote: "small joy make a big smile", alt: "Today's pixel friend, adventure slime" },
      { img: "assets/char-cloudwhale.png", name: "☁️ Cloud Whale", quote: "float light, dream big", alt: "Today's pixel friend, cloud whale" },
    ],
    ja: [
      { img: "assets/hero-dragon.png", name: "🐉 小さなドラゴン", quote: "today small step become tomorrow mountain", alt: "今日のピクセルフレンド、花を持った赤ちゃんドラゴン" },
      { img: "assets/char-fox.png", name: "🦊 小さなキツネ", quote: "kind word grow biggest tree", alt: "今日のピクセルフレンド、小さなキツネ" },
      { img: "assets/char-spacecat.png", name: "🚀 宇宙ネコ", quote: "brave hearts start with small steps", alt: "今日のピクセルフレンド、宇宙ネコ" },
      { img: "assets/char-robot.png", name: "🤖 ロボットガーデナー", quote: "grow slow, bloom sure", alt: "今日のピクセルフレンド、ロボットガーデナー" },
      { img: "assets/char-slime.png", name: "🟢 冒険スライム", quote: "small joy make a big smile", alt: "今日のピクセルフレンド、冒険スライム" },
      { img: "assets/char-cloudwhale.png", name: "☁️ 雲クジラ", quote: "float light, dream big", alt: "今日のピクセルフレンド、雲クジラ" },
    ],
  };

  var translations = {
    ko: {
      "meta.title": "Pixel Grug — Tiny Pixel Stories for Better Days",
      "meta.description": "AI가 매일 새로운 픽셀 친구를 만들어 주는 감성 마이크로 저널 앱. 하루 한 문장, 한 개의 픽셀 캐릭터, 그리고 작은 미소.",
      "nav.homeAria": "Pixel Grug 홈",
      "nav.menuAria": "주요 메뉴",
      "nav.about": "소개",
      "nav.features": "주요 기능",
      "nav.gallery": "픽셀 갤러리",
      "nav.audience": "타겟",
      "nav.tech": "기술 스택",
      "nav.cta": "시작하기",
      "nav.menuOpen": "메뉴 열기",
      "nav.menuClose": "메뉴 닫기",
      "controls.langAria": "언어 선택",
      "controls.themeLight": "라이트 테마로 전환",
      "controls.themeDark": "다크 테마로 전환",
      "controls.themeLightLabel": "Light",
      "controls.themeDarkLabel": "Dark",
      "hero.eyebrow": "Tiny Pixel Stories for Better Days",
      "hero.title": "매일 한 문장,<br />한 개의 <span class=\"accent\">픽셀 친구</span>,<br />그리고 작은 미소.",
      "hero.lead": "<strong>Pixel Grug</strong>는 AI가 생성하는 픽셀 아트 캐릭터와 함께 매일 새로운 짧은 메시지를 전달하는 감성 마이크로 저널 앱입니다. 하루 10초, 그것이면 충분합니다.",
      "hero.ctaFeatures": "기능 둘러보기",
      "hero.ctaGallery": "픽셀 갤러리 보기",
      "hero.stat1Value": "10초",
      "hero.stat1Label": "하루 루틴",
      "hero.stat2Value": "매일",
      "hero.stat2Label": "새로운 캐릭터",
      "hero.stat3Label": "AI 변주",
      "daily.label": "TODAY'S PIXEL",
      "daily.shuffle": "다른 친구 만나기",
      "about.eyebrow": "앱 소개",
      "about.title": "우리는 하루에도 수천 개의 정보를 소비합니다.",
      "about.sub": "하지만 하루를 바꾸는 것은 긴 글보다 짧은 한 문장, 그리고 작은 이미지일지도 모릅니다.",
      "about.quote1": "작은 용이 꽃을 들고 있을 수도 있고,",
      "about.quote2": "모험을 떠나는 슬라임이 등장할 수도 있으며,",
      "about.quote3": "작은 로봇이 오늘의 용기를 건네줄 수도 있습니다.",
      "about.step1": "오늘의 픽셀 친구를 만나고",
      "about.step2": "짧은 문장을 읽고",
      "about.step3": "오늘 하루를 시작합니다",
      "concept.eyebrow": "핵심 컨셉",
      "concept.title": "\"AI가 매일 새로운 픽셀 친구를 만들어 준다.\"",
      "concept.desc": "매일의 메시지는 AI가 생성한 아래 요소 중 하나와 함께 제공됩니다.",
      "concept.tag1": "캐릭터",
      "concept.tag2": "아이템",
      "concept.tag3": "작은 풍경",
      "concept.tag4": "몬스터",
      "concept.tag5": "식물",
      "concept.tag6": "우주 생명체",
      "concept.note": "모든 이미지는 <strong>Gemini Nano Banana Image API</strong>를 이용하여 실시간 또는 사전 생성됩니다.",
      "features.eyebrow": "주요 기능",
      "features.title": "작지만 매일 다시 찾게 되는 경험",
      "features.f1Desc": "매일 하나의 픽셀아트가 생성됩니다. 작은 용, 선인장 친구, 구름 고래, 모험 개구리, 우주 감자처럼 귀여운 캐릭터가 등장합니다.",
      "features.f2Desc": "복잡한 자기계발 대신 하루의 작은 생각을 담은 매우 짧은 한 문장을 전합니다.",
      "features.f3Desc": "매일 생성된 캐릭터는 자동으로 컬렉션에 저장됩니다. \"오늘 만난 친구들\"이라는 감성 도감을 완성해 보세요.",
      "features.f3Alt1": "픽셀 여우",
      "features.f3Alt2": "픽셀 슬라임",
      "features.f3Alt3": "픽셀 우주 고양이",
      "features.f4Desc": "같은 문장이라도 AI는 다른 표정, 다른 색상, 다른 소품, 다른 계절 버전을 생성합니다. 매일 조금씩 새로운 경험입니다.",
      "features.f4Tag1": "표정",
      "features.f4Tag2": "색상",
      "features.f4Tag3": "소품",
      "features.f4Tag4": "계절",
      "features.f5Desc": "홈 화면에서도 오늘의 캐릭터와 오늘의 한 문장을 바로 만날 수 있습니다.",
      "features.f5Alt": "위젯 속 구름 고래",
      "features.f6Desc": "오늘의 픽셀 친구를 SNS 카드 형태로 저장하고 공유할 수 있습니다.",
      "gallery.eyebrow": "AI 이미지 생성",
      "gallery.title": "Gemini Nano Banana가 그리는 픽셀 세계",
      "gallery.sub": "캐릭터부터 사물, 자연, 감정까지 — AI가 매일 새로운 스타일을 생성합니다.",
      "gallery.alt1": "아기 용 픽셀 캐릭터",
      "gallery.alt2": "매직 포션과 행운의 동전 픽셀 오브젝트",
      "gallery.alt3": "꽃과 버섯 픽셀 자연물",
      "gallery.alt4": "용기를 건네는 로봇 가드너",
      "philosophy.eyebrow": "디자인 철학",
      "philosophy.title": "복잡한 기능보다<br /><span class=\"accent\">감정 경험</span>을 디자인합니다.",
      "philosophy.desc": "우리는 사용자가 앱을 오래 사용하는 것이 아니라, 매일 다시 찾아오는 경험을 만들고 싶습니다.",
      "philosophy.big": "하루 10초. 그것이면 충분합니다.",
      "audience.eyebrow": "타겟 사용자",
      "audience.title": "이런 분들을 위해 만들었어요",
      "audience.c1Title": "따뜻한 감성을 원하는 사람",
      "audience.c1Desc": "AI 시대에도 사람의 온기와 감성을 그리워하는 분들을 위해.",
      "audience.c2Title": "게임과 픽셀아트를 좋아하는 사람",
      "audience.c2Desc": "이런 감성을 사랑하는 분들에게.",
      "audience.c3Title": "기분 좋게 하루를 시작하고 싶은 직장인",
      "audience.c3Desc": "복잡한 생산성 앱보다 간단한 루틴을 선호하는 분들에게.",
      "audience.c4Title": "감성 디자인을 좋아하는 사람",
      "audience.c4Desc": "미니멀한 서비스를 선호하는 분들에게.",
      "diff.eyebrow": "차별화 포인트",
      "diff.title": "기존 명언 앱과 무엇이 다를까요?",
      "diff.oldTitle": "기존 명언 앱",
      "diff.old1": "텍스트 중심",
      "diff.old2": "고정 이미지",
      "diff.old3": "단순 명언",
      "diff.old4": "이미지 없음",
      "diff.old5": "읽고 끝",
      "diff.new1": "AI 생성 픽셀 캐릭터 중심",
      "diff.new2": "매일 새로운 AI 이미지",
      "diff.new3": "이야기와 캐릭터가 있는 경험",
      "diff.new4": "Pixel Collection 제공",
      "diff.new5": "수집하는 재미",
      "tech.eyebrow": "기술 스택",
      "tech.title": "탄탄한 기술 위에 세운 감성",
      "tech.anim": "(애니메이션)",
      "tech.sentence": "(문장 생성)",
      "tech.quality": "(향후 고품질 옵션)",
      "tech.optional": "(선택)",
      "tech.scheduler": "(일일 콘텐츠 생성)",
      "vision.eyebrow": "장기 비전",
      "vision.quote": "\"Duolingo가 학습 습관을 만들었다면,<br />Pixel Grug는 <span class=\"accent\">작은 행복의 습관</span>을 만든다.\"",
      "vision.desc": "장기적으로 캐릭터는 사용자의 감정과 취향을 반영해 성장하는 <strong>AI Companion</strong>으로 확장됩니다. 생성형 AI + 감성 UX + 수집형 콘텐츠를 결합한, 나만의 작은 세계를 만들어 갑니다.",
      "vision.cta": "오늘의 픽셀 친구 만나기",
      "footer.menuAria": "푸터 메뉴",
      "footer.copy": "© 2026 Pixel Grug. 하루 10초의 작은 행복.",
    },
    en: {
      "meta.title": "Pixel Grug — Tiny Pixel Stories for Better Days",
      "meta.description": "A warm micro-journal app where AI creates a new pixel friend every day. One sentence, one pixel character, and a small smile.",
      "nav.homeAria": "Pixel Grug home",
      "nav.menuAria": "Main menu",
      "nav.about": "About",
      "nav.features": "Features",
      "nav.gallery": "Gallery",
      "nav.audience": "Audience",
      "nav.tech": "Tech",
      "nav.cta": "Get Started",
      "nav.menuOpen": "Open menu",
      "nav.menuClose": "Close menu",
      "controls.langAria": "Language selection",
      "controls.themeLight": "Switch to light theme",
      "controls.themeDark": "Switch to dark theme",
      "controls.themeLightLabel": "Light",
      "controls.themeDarkLabel": "Dark",
      "hero.eyebrow": "Tiny Pixel Stories for Better Days",
      "hero.title": "One sentence a day,<br />one <span class=\"accent\">pixel friend</span>,<br />and a small smile.",
      "hero.lead": "<strong>Pixel Grug</strong> is a warm micro-journal app that delivers a short daily message alongside AI-generated pixel art characters. Ten seconds a day is all you need.",
      "hero.ctaFeatures": "Explore Features",
      "hero.ctaGallery": "View Gallery",
      "hero.stat1Value": "10 sec",
      "hero.stat1Label": "daily routine",
      "hero.stat2Value": "Daily",
      "hero.stat2Label": "new character",
      "hero.stat3Label": "AI variations",
      "daily.label": "TODAY'S PIXEL",
      "daily.shuffle": "Meet another friend",
      "about.eyebrow": "About",
      "about.title": "We consume thousands of pieces of information every day.",
      "about.sub": "But what changes your day might be a short sentence and a tiny image—not a long article.",
      "about.quote1": "A small dragon might be holding a flower,",
      "about.quote2": "an adventurous slime might appear,",
      "about.quote3": "or a little robot might pass on today's courage.",
      "about.step1": "Meet today's pixel friend",
      "about.step2": "Read a short sentence",
      "about.step3": "Start your day",
      "concept.eyebrow": "Core Concept",
      "concept.title": "\"AI creates a new pixel friend every day.\"",
      "concept.desc": "Each daily message comes with one of the AI-generated elements below.",
      "concept.tag1": "Character",
      "concept.tag2": "Item",
      "concept.tag3": "Tiny landscape",
      "concept.tag4": "Monster",
      "concept.tag5": "Plant",
      "concept.tag6": "Space creature",
      "concept.note": "All images are generated in real time or pre-generated using the <strong>Gemini Nano Banana Image API</strong>.",
      "features.eyebrow": "Features",
      "features.title": "Small, but worth coming back to every day",
      "features.f1Desc": "One pixel art piece is generated each day. Cute characters like a baby dragon, cactus friend, cloud whale, adventure frog, and space potato appear.",
      "features.f2Desc": "Instead of complex self-help, we deliver a very short sentence with a small thought for the day.",
      "features.f3Desc": "Characters generated each day are automatically saved to your collection. Complete your emotional catalog of \"friends met today.\"",
      "features.f3Alt1": "Pixel fox",
      "features.f3Alt2": "Pixel slime",
      "features.f3Alt3": "Pixel space cat",
      "features.f4Desc": "Even with the same sentence, AI generates different expressions, colors, props, and seasonal versions. A slightly new experience every day.",
      "features.f4Tag1": "Expression",
      "features.f4Tag2": "Color",
      "features.f4Tag3": "Props",
      "features.f4Tag4": "Season",
      "features.f5Desc": "Meet today's character and sentence right on your home screen.",
      "features.f5Alt": "Cloud whale in widget",
      "features.f6Desc": "Save and share today's pixel friend as an SNS card.",
      "gallery.eyebrow": "AI Image Generation",
      "gallery.title": "A pixel world drawn by Gemini Nano Banana",
      "gallery.sub": "From characters to objects, nature, and emotions — AI generates new styles every day.",
      "gallery.alt1": "Baby dragon pixel character",
      "gallery.alt2": "Magic potion and lucky coin pixel objects",
      "gallery.alt3": "Flower and mushroom pixel nature",
      "gallery.alt4": "Robot gardener sharing courage",
      "philosophy.eyebrow": "Design Philosophy",
      "philosophy.title": "We design <span class=\"accent\">emotional experiences</span><br />over complex features.",
      "philosophy.desc": "We don't want users to spend a long time in the app—we want them to come back every day.",
      "philosophy.big": "Ten seconds a day. That's enough.",
      "audience.eyebrow": "Target Audience",
      "audience.title": "Made for people like you",
      "audience.c1Title": "Those who want warmth",
      "audience.c1Desc": "For those who still crave human warmth and emotion in the AI era.",
      "audience.c2Title": "Game and pixel art lovers",
      "audience.c2Desc": "For those who love this kind of aesthetic.",
      "audience.c3Title": "Workers who want a good start",
      "audience.c3Desc": "For those who prefer simple routines over complex productivity apps.",
      "audience.c4Title": "Emotional design enthusiasts",
      "audience.c4Desc": "For those who prefer minimal services.",
      "diff.eyebrow": "Differentiation",
      "diff.title": "How is it different from quote apps?",
      "diff.oldTitle": "Traditional quote apps",
      "diff.old1": "Text-focused",
      "diff.old2": "Fixed images",
      "diff.old3": "Simple quotes",
      "diff.old4": "No images",
      "diff.old5": "Read and done",
      "diff.new1": "AI-generated pixel characters",
      "diff.new2": "New AI image every day",
      "diff.new3": "Experience with stories and characters",
      "diff.new4": "Pixel Collection included",
      "diff.new5": "Joy of collecting",
      "tech.eyebrow": "Tech Stack",
      "tech.title": "Emotion built on solid technology",
      "tech.anim": "(animation)",
      "tech.sentence": "(sentence generation)",
      "tech.quality": "(future high-quality option)",
      "tech.optional": "(optional)",
      "tech.scheduler": "(daily content generation)",
      "vision.eyebrow": "Long-term Vision",
      "vision.quote": "\"If Duolingo built learning habits,<br />Pixel Grug builds <span class=\"accent\">small happiness habits</span>.\"",
      "vision.desc": "Over time, characters will grow into an <strong>AI Companion</strong> that reflects users' emotions and tastes. We create your own small world combining generative AI, emotional UX, and collectible content.",
      "vision.cta": "Meet today's pixel friend",
      "footer.menuAria": "Footer menu",
      "footer.copy": "© 2026 Pixel Grug. A small happiness in ten seconds.",
    },
    ja: {
      "meta.title": "Pixel Grug — Tiny Pixel Stories for Better Days",
      "meta.description": "AIが毎日新しいピクセルフレンドを作ってくれる、感性マイクロジャーナルアプリ。一日一文、ピクセルキャラクターひとつ、そして小さな笑顔。",
      "nav.homeAria": "Pixel Grug ホーム",
      "nav.menuAria": "メインメニュー",
      "nav.about": "紹介",
      "nav.features": "主な機能",
      "nav.gallery": "ギャラリー",
      "nav.audience": "ターゲット",
      "nav.tech": "技術スタック",
      "nav.cta": "始める",
      "nav.menuOpen": "メニューを開く",
      "nav.menuClose": "メニューを閉じる",
      "controls.langAria": "言語選択",
      "controls.themeLight": "ライトテーマに切り替え",
      "controls.themeDark": "ダークテーマに切り替え",
      "controls.themeLightLabel": "Light",
      "controls.themeDarkLabel": "Dark",
      "hero.eyebrow": "Tiny Pixel Stories for Better Days",
      "hero.title": "毎日一文、<br />ひとりの<span class=\"accent\">ピクセルフレンド</span>、<br />そして小さな笑顔。",
      "hero.lead": "<strong>Pixel Grug</strong>は、AIが生成するピクセルアートキャラクターとともに、毎日新しい短いメッセージを届ける感性マイクロジャーナルアプリです。一日10秒、それで十分です。",
      "hero.ctaFeatures": "機能を見る",
      "hero.ctaGallery": "ギャラリーを見る",
      "hero.stat1Value": "10秒",
      "hero.stat1Label": "一日のルーティン",
      "hero.stat2Value": "毎日",
      "hero.stat2Label": "新しいキャラクター",
      "hero.stat3Label": "AIバリエーション",
      "daily.label": "TODAY'S PIXEL",
      "daily.shuffle": "別のフレンドに会う",
      "about.eyebrow": "アプリ紹介",
      "about.title": "私たちは一日に何千もの情報を消費しています。",
      "about.sub": "でも一日を変えるのは、長い文章より短い一文と小さな画像かもしれません。",
      "about.quote1": "小さなドラゴンが花を持っているかもしれないし、",
      "about.quote2": "冒険するスライムが現れるかもしれないし、",
      "about.quote3": "小さなロボットが今日の勇気を届けてくれるかもしれません。",
      "about.step1": "今日のピクセルフレンドに会い",
      "about.step2": "短い一文を読み",
      "about.step3": "今日の一日を始めます",
      "concept.eyebrow": "核心コンセプト",
      "concept.title": "「AIが毎日新しいピクセルフレンドを作ってくれる。」",
      "concept.desc": "毎日のメッセージは、AIが生成した下記の要素のひとつとともに届けられます。",
      "concept.tag1": "キャラクター",
      "concept.tag2": "アイテム",
      "concept.tag3": "小さな風景",
      "concept.tag4": "モンスター",
      "concept.tag5": "植物",
      "concept.tag6": "宇宙生物",
      "concept.note": "すべての画像は<strong>Gemini Nano Banana Image API</strong>を利用してリアルタイムまたは事前生成されます。",
      "features.eyebrow": "主な機能",
      "features.title": "小さいけれど、毎日また訪れたくなる体験",
      "features.f1Desc": "毎日ひとつのピクセルアートが生成されます。小さなドラゴン、サボテンの友達、雲クジラ、冒険カエル、宇宙イモのようなかわいいキャラクターが登場します。",
      "features.f2Desc": "複雑な自己啓発の代わりに、一日の小さな考えを込めた非常に短い一文を届けます。",
      "features.f3Desc": "毎日生成されたキャラクターは自動的にコレクションに保存されます。「今日出会った友達」という感性図鑑を完成させましょう。",
      "features.f3Alt1": "ピクセルキツネ",
      "features.f3Alt2": "ピクセルスライム",
      "features.f3Alt3": "ピクセル宇宙ネコ",
      "features.f4Desc": "同じ文でも、AIは異なる表情、色、小道具、季節バージョンを生成します。毎日少しずつ新しい体験です。",
      "features.f4Tag1": "表情",
      "features.f4Tag2": "色",
      "features.f4Tag3": "小道具",
      "features.f4Tag4": "季節",
      "features.f5Desc": "ホーム画面でも今日のキャラクターと一文にすぐ出会えます。",
      "features.f5Alt": "ウィジェットの雲クジラ",
      "features.f6Desc": "今日のピクセルフレンドをSNSカード形式で保存・共有できます。",
      "gallery.eyebrow": "AI画像生成",
      "gallery.title": "Gemini Nano Bananaが描くピクセル世界",
      "gallery.sub": "キャラクターから物、自然、感情まで — AIが毎日新しいスタイルを生成します。",
      "gallery.alt1": "赤ちゃんドラゴンのピクセルキャラクター",
      "gallery.alt2": "魔法のポーションと幸運のコインのピクセルオブジェクト",
      "gallery.alt3": "花とキノコのピクセル自然物",
      "gallery.alt4": "勇気を届けるロボットガーデナー",
      "philosophy.eyebrow": "デザイン哲学",
      "philosophy.title": "複雑な機能より<br /><span class=\"accent\">感情体験</span>をデザインします。",
      "philosophy.desc": "ユーザーにアプリを長く使ってもらうのではなく、毎日また訪れてもらう体験を作りたいのです。",
      "philosophy.big": "一日10秒。それで十分です。",
      "audience.eyebrow": "ターゲットユーザー",
      "audience.title": "こんな方のために作りました",
      "audience.c1Title": "温かい感性を求める人",
      "audience.c1Desc": "AI時代でも人の温もりと感性を恋しがる方のために。",
      "audience.c2Title": "ゲームとピクセルアートが好きな人",
      "audience.c2Desc": "こういう感性を愛する方に。",
      "audience.c3Title": "気持ちよく一日を始めたい社会人",
      "audience.c3Desc": "複雑な生産性アプリよりシンプルなルーティンを好む方に。",
      "audience.c4Title": "感性デザインが好きな人",
      "audience.c4Desc": "ミニマルなサービスを好む方に。",
      "diff.eyebrow": "差別化ポイント",
      "diff.title": "既存の名言アプリと何が違う？",
      "diff.oldTitle": "既存の名言アプリ",
      "diff.old1": "テキスト中心",
      "diff.old2": "固定画像",
      "diff.old3": "単純な名言",
      "diff.old4": "画像なし",
      "diff.old5": "読んで終わり",
      "diff.new1": "AI生成ピクセルキャラクター中心",
      "diff.new2": "毎日新しいAI画像",
      "diff.new3": "物語とキャラクターのある体験",
      "diff.new4": "Pixel Collection提供",
      "diff.new5": "集める楽しさ",
      "tech.eyebrow": "技術スタック",
      "tech.title": "堅実な技術の上に築いた感性",
      "tech.anim": "（アニメーション）",
      "tech.sentence": "（文生成）",
      "tech.quality": "（将来の高品質オプション）",
      "tech.optional": "（選択）",
      "tech.scheduler": "（日次コンテンツ生成）",
      "vision.eyebrow": "長期ビジョン",
      "vision.quote": "「Duolingoが学習習慣を作ったなら、<br />Pixel Grugは<span class=\"accent\">小さな幸せの習慣</span>を作る。」",
      "vision.desc": "長期的にはキャラクターはユーザーの感情と好みを反映して成長する<strong>AI Companion</strong>に拡張されます。生成AI + 感性UX + 収集型コンテンツを組み合わせた、自分だけの小さな世界を作ります。",
      "vision.cta": "今日のピクセルフレンドに会う",
      "footer.menuAria": "フッターメニュー",
      "footer.copy": "© 2026 Pixel Grug. 一日10秒の小さな幸せ。",
    },
  };

  var currentLang = "ko";

  function detectLanguage() {
    try {
      var stored = localStorage.getItem(LANG_KEY);
      if (stored && SUPPORTED.indexOf(stored) !== -1) return stored;
    } catch (e) { /* ignore */ }

    var nav = (navigator.language || navigator.userLanguage || "ko").toLowerCase();
    if (nav.indexOf("ja") === 0) return "ja";
    if (nav.indexOf("en") === 0) return "en";
    if (nav.indexOf("ko") === 0) return "ko";
    return "ko";
  }

  function t(key) {
    var dict = translations[currentLang] || translations.ko;
    return dict[key] != null ? dict[key] : (translations.ko[key] || key);
  }

  function applyTextNodes() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var spec = el.getAttribute("data-i18n-attr");
      if (!spec) return;
      spec.split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) {
          var attr = parts[0].trim();
          var key = parts[1].trim();
          el.setAttribute(attr, t(key));
        }
      });
    });
  }

  function applyMeta() {
    document.title = t("meta.title");
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));
    document.documentElement.lang = currentLang;
  }

  function updateLangButtons() {
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      var lang = btn.getAttribute("data-lang");
      var active = lang === currentLang;
      btn.setAttribute("aria-pressed", String(active));
      btn.classList.toggle("is-active", active);
    });
  }

  function updateDailyCard(index) {
    var friends = friendsByLang[currentLang] || friendsByLang.ko;
    var i = typeof index === "number" ? index : 0;
    var f = friends[i];
    if (!f) return;

    var dailyImg = document.getElementById("dailyImg");
    var dailyName = document.getElementById("dailyName");
    var dailyQuote = document.getElementById("dailyQuote");
    if (dailyImg) {
      dailyImg.src = f.img;
      dailyImg.alt = f.alt;
    }
    if (dailyName) dailyName.textContent = f.name;
    if (dailyQuote) dailyQuote.textContent = f.quote;
  }

  function applyLanguage(lang, dailyIndex) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "ko";
    currentLang = lang;

    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) { /* ignore */ }

    applyMeta();
    applyTextNodes();
    updateLangButtons();
    updateDailyCard(typeof dailyIndex === "number" ? dailyIndex : window.PixelGrugDailyIndex || 0);

    if (global.PixelGrugTheme && global.PixelGrugTheme.updateToggleLabel) {
      global.PixelGrugTheme.updateToggleLabel();
    }

    var toggle = document.getElementById("navToggle");
    if (toggle && !toggle.classList.contains("is-open")) {
      toggle.setAttribute("aria-label", t("nav.menuOpen"));
    }

    try {
      document.dispatchEvent(new CustomEvent("pixelgrug:langchange", { detail: { lang: lang } }));
    } catch (e) { /* ignore */ }
  }

  function initLangSwitch() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-lang]");
      if (!btn || !btn.classList.contains("lang-switch__btn")) return;
      e.preventDefault();
      e.stopPropagation();
      var lang = btn.getAttribute("data-lang");
      if (lang) applyLanguage(lang, window.PixelGrugDailyIndex || 0);
    });
  }

  global.PixelGrugI18n = {
    LANG_KEY: LANG_KEY,
    SUPPORTED: SUPPORTED,
    friendsByLang: friendsByLang,
    detectLanguage: detectLanguage,
    t: t,
    getLang: function () { return currentLang; },
    applyLanguage: applyLanguage,
    updateDailyCard: updateDailyCard,
    init: function () {
      applyLanguage(detectLanguage(), 0);
      initLangSwitch();
    },
  };
})(window);
