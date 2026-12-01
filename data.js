// 공지 내용 — 점검 안내. 언어별로 칸 구성이 다를 수 있다.
// secs 의 순서가 화면 단원 순서다. issues = 점검 후 추가 안내(확인된 이슈), 나머지는 게임 영역(character 캐릭터 / event 이벤트 / mode 모드 / shop 상점 / system 시스템 / fix 버그 수정 …).
// 카드 tag: new 신규 / renew 개편 / change 변경 / event 이벤트 / end 종료 / reward 지급 / limit 기한 — 점검 하이라이트에서 이 기준으로 묶인다. hl: true 는 하이라이트 큰 칸.
// chg: [{k, from, to}] 는 '항목: 전 ⇒ 후' 한 줄. deadline 은 UTC ISO. 12/2 16:59 KST = 07:59Z
// pop: 누르면 크게 뜨는 배너(주소의 {L} = kr/en/jp). items 도 { t: 이름, pop: 배너 } 로 쓰면 항목마다 누를 수 있다.
// issues 는 { id } 만 적는다 — 문장·상태는 issues.js 한 곳(고쳐지면 거기서 fixed 로).
// 11/25 점검 안내는 점검 당일에 올리지 못해 12/1 에 늦게 올렸다. 항목은 그 주 디스코드 점검 공지 기준.
window.NOTICE = {
  updated: "2026-11-25",
  kr: {
    eyebrow: "3on3 FreeStyle · 11/25 정기 점검", title: ["11/25 ", "점검 안내"],
    lead: "금번 점검과 함께 확인하셔야 할 안내를 한 곳에 모았습니다.",
    secs: { issues: "점검 후 추가 안내", event: "이벤트", shop: "상점", system: "시스템", fix: "버그 수정 및 기능 개선" },
    left: "남음", ended: "종료", d: "일", h: "시간", m: "분",
    foot: "앞으로도 이용자분들께서 불편을 겪지 않도록 최선을 다하겠습니다. 감사합니다.",
    issuesEmpty: "현재 확인된 이슈가 없습니다.", st: { checking: "확인 중", planned: "수정 예정", fixed: "수정 완료", notice: "공지", delivered: "지급 완료" }, added: "추가", dl: { found: "확인", fixed: "수정" },
    issues: [],
    cards: [
      { sec: "event", tag: "event", hl: true, title: "추수감사절 주간 이벤트 (로그인 · 접속 유지)", img: "img/banner/1125-weekly-event-art.png", pop: "img/banner/1125-weekly-event-{L}.jpg",
        desc: "추수감사절을 맞아 준비한 주간 이벤트! 로그인하고 게임에 접속해 있으면 초월 노트와 교본 등 다양한 성장 아이템과 특별한 네임택을 획득하실 수 있습니다!",
        big: { k: "이벤트 기간", v: "11/25 - 12/2 16:59 KST", deadline: "2026-12-02T07:59:00Z" },
        items: [{ t: "로그인 이벤트", more: [["DAY 1", "초월 노트 x1"], ["DAY 2", "초월 노트 x1"], ["DAY 3", "'블랙 프라이데이!' 네임택 x1"], ["DAY 4", "초월 노트 x1"], ["DAY 5", "초월 노트 x1"], ["DAY 6", "'추수감사절 칠면조' 네임택 x1"], ["DAY 7", "초월 노트 x1"]] },
                { t: "접속 유지 이벤트", more: [["5분", "Coin x30"], ["10분", "Coin x120"], ["20분", "Coin x150"], ["30분", "XP 드링크(L) x1"], ["45분", "초급 교본 x3"], ["1시간", "중급 교본 x2"], ["1시간 30분", "상급 교본 x1"]] }] },
      { sec: "event", tag: "event", title: "블랙 프라이데이 플렉스 이벤트", pop: "img/banner/1125-flex-{L}.jpg",
        desc: "이벤트 기간 동안 포인트를 가장 많이 사용한 TOP 5 유저는 'P-FLEX' 네임택을 획득하실 수 있습니다!",
        big: { k: "이벤트 기간", v: "11/25 - 12/2 16:59 KST", deadline: "2026-12-02T07:59:00Z" },
        note: "보상은 12/2 점검 중 지급됩니다." },
      { sec: "event", tag: "reward", title: "보상 지급",
        desc: "아래 보상이 지급되었습니다.",
        items: [{ t: "자이언트 G 초월 미션", pop: "img/banner/1118-intensive-mission-{L}.jpg" }, { t: "[디스코드] 프리스타일 강화 이벤트" }],
        rows: [["지급", "11/25 점검 중", 1]] },
      { sec: "shop", tag: "new", title: "올포지션 초월 아이템 프로모션 이벤트" },
      { sec: "shop", tag: "new", title: "포인트 캐릭터 50% 할인", pop: "img/banner/1125-point-char-50-{L}.jpg",
        desc: "특별한 가격으로 새로운 멤버를 영입해보세요! 모든 포인트 캐릭터가 50% 할인됩니다!",
        big: { k: "판매 기간", v: "11/25 - 12/2 16:59 KST", deadline: "2026-12-02T07:59:00Z" } },
      { sec: "shop", tag: "new", title: "신규 의상 업데이트" },
      { sec: "fix",
        list: ["바스키 5성 특성 능력치 증가 미적용 오류 수정", "일부 캐릭터 스킬에서 프리스타일 모션 적용 없이 사용 횟수가 소모되던 현상 수정", "마이픽 이벤트 아이템 표기 오류 수정", "성장도 랭킹 점수 이상 현상 수정"] }
    ]
  },
  en: {
    eyebrow: "3on3 FreeStyle · 11/25 Scheduled Maintenance", title: ["11/25 ", "Maintenance Notice"],
    lead: "Everything you need to know with this maintenance, all in one place.",
    secs: { issues: "Post-Maintenance Updates", event: "Events", shop: "Shop", system: "Systems", fix: "Bug Fixes & Improvements" },
    left: "left", ended: "Ended", d: "d", h: "h", m: "m", foot: "Thank you.",
    issuesEmpty: "There are no known issues at this time.", st: { checking: "Investigating", planned: "Fix Scheduled", fixed: "Fixed", notice: "Notice", delivered: "Delivered" }, added: "Added", dl: { found: "Reported", fixed: "Fixed" },
    issues: [],
    cards: [
      { sec: "event", tag: "event", hl: true, title: "Thanksgiving Weekly Event (Login & Stay Connected)", img: "img/banner/1125-weekly-event-art.png", pop: "img/banner/1125-weekly-event-{L}.jpg",
        desc: "A weekly event to celebrate Thanksgiving! Log in and stay connected to earn Intensive Notes, Manuals and special Nametags!",
        big: { k: "Event Period", v: "Nov 25 - Dec 1, 23:59 PST", deadline: "2026-12-02T07:59:00Z" },
        items: [{ t: "Login Bonus", more: [["DAY 1", "Intensive Note x1"], ["DAY 2", "Intensive Note x1"], ["DAY 3", "'Black Friday!' Nametag x1"], ["DAY 4", "Intensive Note x1"], ["DAY 5", "Intensive Note x1"], ["DAY 6", "'Thanksgiving Turkey' Nametag x1"], ["DAY 7", "Intensive Note x1"]] },
                { t: "Stay Connected", more: [["5 min", "Coin x30"], ["10 min", "Coin x120"], ["20 min", "Coin x150"], ["30 min", "XP DRINK (L) x1"], ["45 min", "Beginner Manual x3"], ["1 hr", "Intermediate Manual x2"], ["1 hr 30 min", "Advanced Manual x1"]] }] },
      { sec: "event", tag: "event", title: "Black Friday Flex Event", pop: "img/banner/1125-flex-{L}.jpg",
        desc: "During the event period, the Top 5 users who spend the most Points can get the 'Point-Flex' Nametag!",
        big: { k: "Event Period", v: "Nov 25 - Dec 1, 23:59 PST", deadline: "2026-12-02T07:59:00Z" },
        note: "Rewards will be distributed during the Dec. 2nd maintenance." },
      { sec: "event", tag: "reward", title: "Reward Distribution",
        desc: "The rewards below have been distributed.",
        items: [{ t: "Giant G's Intensive Mission", pop: "img/banner/1118-intensive-mission-{L}.jpg" }, { t: "[Discord] Freestyle Enhancement Event" }],
        rows: [["Distribution", "During the 11/25 maintenance", 1]] },
      { sec: "shop", tag: "new", title: "All-Position Intensive Item Promotion Event" },
      { sec: "shop", tag: "new", title: "Point Character 50% OFF", pop: "img/banner/1125-point-char-50-{L}.jpg",
        desc: "Recruit new characters at a special price! All Point Characters are 50% OFF!",
        big: { k: "Sales Period", v: "Nov 25 - Dec 1, 23:59 PST", deadline: "2026-12-02T07:59:00Z" } },
      { sec: "shop", tag: "new", title: "New Costume Update" },
      { sec: "fix",
        list: ["Fixed Basky's 5-Star Trait stat bonus not applying", "Fixed freestyle uses being consumed without a freestyle motion being applied on some character skills", "Fixed MY PICK Event item display error", "Fixed abnormal Growth Ranking scores"] }
    ]
  },
  jp: {
    eyebrow: "3on3 FreeStyle · 11/25 定期メンテナンス", title: ["11/25 ", "メンテナンスのご案内"],
    lead: "今回のメンテナンスとあわせてご確認いただきたいご案内をまとめました。",
    secs: { issues: "追加のお知らせ", event: "イベント", shop: "ショップ", system: "システム", fix: "バグ修正および機能改善" },
    left: "残り", ended: "終了", d: "日", h: "時間", m: "分", leftFirst: true, foot: "ありがとうございます。",
    issuesEmpty: "現在確認されている不具合はありません。", st: { checking: "確認中", planned: "修正予定", fixed: "修正済み", notice: "お知らせ", delivered: "配布済み" }, added: "追加", dl: { found: "確認", fixed: "修正" },
    issues: [],
    cards: [
      { sec: "event", tag: "event", hl: true, title: "感謝祭 週間イベント（ログイン・接続維持）", img: "img/banner/1125-weekly-event-art.png", pop: "img/banner/1125-weekly-event-{L}.jpg",
        desc: "感謝祭を記念した週間イベント！ログインしてゲームに接続しているだけで、超越ノートや教本などの成長アイテムと特別なネームタグを獲得できます！",
        big: { k: "イベント期間", v: "11月25日 - 12月2日 16:59 JST", deadline: "2026-12-02T07:59:00Z" },
        items: [{ t: "ログインイベント", more: [["1日目", "超越ノート x1"], ["2日目", "超越ノート x1"], ["3日目", "特別ネームタグ x1"], ["4日目", "超越ノート x1"], ["5日目", "超越ノート x1"], ["6日目", "特別ネームタグ x1"], ["7日目", "超越ノート x1"]] },
                { t: "接続維持イベント", more: [["5分", "Coin x30"], ["10分", "Coin x120"], ["20分", "Coin x150"], ["30分", "XPドリンク(L) x1"], ["45分", "初級教本 x3"], ["1時間", "中級教本 x2"], ["1時間30分", "上級教本 x1"]] }] },
      { sec: "event", tag: "event", title: "ブラックフライデー フレックスイベント", pop: "img/banner/1125-flex-{L}.jpg",
        desc: "イベント期間中にポイントを最も多く使用したTOP5ユーザーは「P-FLEX」ネームタグをゲットできます！",
        big: { k: "イベント期間", v: "11月25日 - 12月2日 16:59 JST", deadline: "2026-12-02T07:59:00Z" },
        note: "報酬は12月2日のメンテナンス中に配布されます。" },
      { sec: "event", tag: "reward", title: "報酬配布",
        desc: "下記の報酬を配布いたしました。",
        items: [{ t: "ジャイアントGの超越ミッション", pop: "img/banner/1118-intensive-mission-{L}.jpg" }, { t: "【Discord】フリースタイル強化イベント" }],
        rows: [["配布", "11/25のメンテナンス中", 1]] },
      { sec: "shop", tag: "new", title: "オールポジション超越アイテムプロモーションイベント" },
      { sec: "shop", tag: "new", title: "ポイントキャラクター50%割引！", pop: "img/banner/1125-point-char-50-{L}.jpg",
        desc: "特別価格で新しいメンバーを迎えよう！すべてのポイントキャラクターが50%割引！",
        big: { k: "販売期間", v: "11月25日 - 12月2日 16:59 JST", deadline: "2026-12-02T07:59:00Z" } },
      { sec: "shop", tag: "new", title: "新規コスチュームアップデート" },
      { sec: "fix",
        list: ["バスキーの5星特性の能力値増加が適用されない不具合を修正", "一部キャラクターのスキルでフリースタイルモーションの適用なしに使用回数が消費される不具合を修正", "マイピックイベントのアイテム表記の不具合を修正", "成長度ランキングのスコアに異常が発生する不具合を修正"] }
    ]
  }
};
