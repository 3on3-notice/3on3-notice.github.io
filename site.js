/* 3on3 FreeStyle 공지 사이트 목록 — 공지 홈(/)이 중심이고, 가이드 페이지는 pages 에 한 줄씩 등록한다.
   등록하면 공지 홈 오른쪽의 돌아가는 가이드 배너와 모든 가이드 페이지 윗줄(common/hub.js) 메뉴에 함께 나온다.
   state: "live" = 지금 보여 줌 / "past" = 지난 가이드로 내림(주소는 그대로 살아 있음). 페이지를 지우지 말고 past 로 내린다.
   "off" = 공지 홈 배너에서 아예 뺌(지난 가이드에도 안 나옴, 주소·지난 점검 안내의 관련 가이드 연결은 그대로).
   kind: "guide" 가이드(기본) / "video" 영상 / "notice" 공지 — 영상·공지도 오른쪽 배너에 함께 돈다(가이드 윗줄 메뉴엔 가이드만).
   유튜브 영상은 yt 에 영상 id 만 적으면 주소·썸네일이 만들어진다. 언어마다 주소가 다르면 kr/en/jp 안에 path.
   예) { id: "maint-video-1104", kind: "video", yt: "영상id", date: "2026-11-04", state: "live", kr: { title: "11/04 점검 영상" }, en: {…}, jp: {…} }
   예) { id: "court-summit", kind: "notice", path: "/court-summit/", art: "/court-summit/art.jpg", date: "…", state: "live", kr: {…}, en: {…}, jp: {…} } */
window.SITE = {
  text: {
    kr: { rail: "바로가기", railPrev: "이전", railNext: "다음", kinds: { guide: "가이드", video: "영상", notice: "공지", event: "이벤트" }, watch: "영상 보기",
          home: "공지 홈", guides: "가이드", pastGuides: "지난 가이드", pastNotices: "지난 점검 안내", open: "보기", since: "게시",
          unit: "건", viewingPast: "지난 공지를 보고 있습니다", latest: "이번 주 공지 보기",
          cat: "공지", hl: "점검 하이라이트", relGuides: "관련 가이드", pastMaint: "지난 점검 안내", updatedOn: "업데이트",
          prevWeek: "이전 점검", nextWeek: "다음 점검", prevMonth: "이전 달", nextMonth: "다음 달", pickMonth: "달 고르기", thisWeek: "이번 주", viewing: "보는 중", count: "{n}건", count1: "1건", seeBanner: "배너 보기", seeScreen: "화면 보기",
          tags: { new: "신규", renew: "개편", change: "변경", event: "이벤트", end: "종료", reward: "지급", limit: "기한" } },
    en: { rail: "Quick Links", railPrev: "Previous", railNext: "Next", kinds: { guide: "Guide", video: "Video", notice: "Notice", event: "Event" }, watch: "Watch",
          home: "Notice Home", guides: "Guides", pastGuides: "Past Guides", pastNotices: "Past Maintenance Notices", open: "Open", since: "Posted",
          unit: "", viewingPast: "You are viewing a past notice", latest: "See this week's notice",
          cat: "Notice", hl: "Maintenance Highlights", relGuides: "Related Guides", pastMaint: "Past Maintenance Notices", updatedOn: "Updated",
          prevWeek: "Previous", nextWeek: "Next", prevMonth: "Previous month", nextMonth: "Next month", pickMonth: "Choose a month", thisWeek: "This week", viewing: "Viewing", count: "{n} notices", count1: "1 notice", seeBanner: "View banner", seeScreen: "View screen",
          tags: { new: "New", renew: "Renewal", change: "Change", event: "Event", end: "Ended", reward: "Reward", limit: "Deadline" } },
    jp: { rail: "クイックリンク", railPrev: "前へ", railNext: "次へ", kinds: { guide: "ガイド", video: "動画", notice: "お知らせ", event: "イベント" }, watch: "動画を見る",
          home: "お知らせホーム", guides: "ガイド", pastGuides: "過去のガイド", pastNotices: "過去のメンテナンスのご案内", open: "見る", since: "掲載",
          unit: "件", viewingPast: "過去のお知らせを表示しています", latest: "今週のお知らせを見る",
          cat: "お知らせ", hl: "メンテナンスハイライト", relGuides: "関連ガイド", pastMaint: "過去のメンテナンスのご案内", updatedOn: "更新",
          prevWeek: "前のメンテナンス", nextWeek: "次のメンテナンス", prevMonth: "前の月", nextMonth: "次の月", pickMonth: "月を選ぶ", thisWeek: "今週", viewing: "表示中", count: "{n}件", count1: "1件", seeBanner: "バナーを見る", seeScreen: "画面を見る",
          tags: { new: "新規", renew: "改編", change: "変更", event: "イベント", end: "終了", reward: "配布", limit: "期限" } }
  },
  pages: [
    // 11/18 사용자 지시: 11/18 업데이트 상세(공식 홈페이지 개발자 노트 6969)는 프리스타일 가이드가 아니라 공지 홈 바로가기에 연결. 화면에 '패치 노트'라는 말은 쓰지 않는다
    // 11/25 판을 올리며(12/1) 11/18 업데이트 상세는 past 로. 11/25 는 공식 홈페이지 상세 글이 없어 11/25 업데이트 영상을 건다
    // 12/2 승부예측 담당 대화 요청: 대진표 공개·접수 시작(open:true) 때 live 로 올린다. 그 전엔 off. 마감 12/5 18:00 KST 뒤 내릴지 사용자에게 묻는다
    // 12/9: 승부예측 12/5 마감 → off
    { id: "predict-1202", kind: "event", path: "/predict/", date: "2026-12-02", state: "off", color: "#F2B705", art: "/predict/img/crew.webp",
      kr: { title: "12월 챔피언십 승부예측", desc: "3지역 우승팀을 맞혀 보세요 · 12/5(토) 18:00 KST 마감" },
      en: { title: "Pick the Podium", desc: "Pick the top 3 teams in all 3 regions · Closes Dec 5, 01:00 PST" },
      jp: { title: "チャンピオンシップ 予想イベント", desc: "3地域の上位チームを予想しよう · 12/5(土) 18:00 JST 締切" } },
    // 12/2: 공식 홈페이지 개발자 노트에 12/2 글이 없어 12/2 업데이트 영상을 건다. 11/25 영상은 off
    // 12/9: 공식 홈페이지 개발자 노트에 12/9 글이 없어 12/9 업데이트 영상을 건다. 12/2 영상은 off
    // 12/16: 12/16 업데이트 영상을 건다. 12/9 영상은 off
    // 12/23: 업데이트 영상으로 교체. 나샤 공개 영상은 off
    // 12/30: 12/30 업데이트 영상을 건다. 12/23 영상은 off
    { id: "video-1230", kind: "video", yt: "o0jY8Mdwe-A", date: "2026-12-30", state: "live",
      kr: { title: "12/30 업데이트 영상", desc: "ACE 와 함께 보는 12/30 바스키 아이코닉 업데이트" },
      en: { title: "Dec 30 Update Video", desc: "ACE walks through the Dec 30 Basky Iconic update" },
      jp: { title: "12/30 アップデート動⁠画", desc: "ACE と見る 12/30 バスキー アイコニック アップデート" } },
    { id: "video-1223", kind: "video", yt: "zGW1Z-zJ4eY", date: "2026-12-23", state: "off",
      kr: { title: "12/23 업데이트 영상", desc: "ACE 와 함께 보는 12/23 신규 캐릭터 나샤 업데이트" },
      en: { title: "Dec 23 Update Video", desc: "ACE walks through the Dec 23 new character Nasha update" },
      jp: { title: "12/23 アップデート動⁠画", desc: "ACE と見る 12/23 新キャラクター ナシャ アップデート" } },
    { id: "video-1223-nasha", kind: "video", yt: "K-XjsfeOFKU", date: "2026-12-23", state: "off",
      kr: { title: "나샤 공개 영상", desc: "두 얼굴의 듀얼 포지션, 신규 캐릭터 나샤를 영상으로 만나보세요" },
      en: { title: "Nasha Trailer", desc: "Meet Nasha, the new dual-position character who plays PG and SG" },
      jp: { title: "ナシャ 紹介映像", desc: "2つの顔を持つデュアルポジション、新キャラクター ナシャを映像でチェック" } },
    { id: "video-1216", kind: "video", yt: "Y-fptf3tNIo", date: "2026-12-16", state: "off",
      kr: { title: "12/16 업데이트 영상", desc: "JOY 와 함께 보는 12/16 NEW 겨울 리그 업데이트" },
      en: { title: "Dec 16 Update Video", desc: "JOY walks through the Dec 16 NEW Winter League update" },
      jp: { title: "12/16 アップデート動⁠画", desc: "JOY と見る 12/16 NEW冬リーグ アップデート" } },
    { id: "video-1209", kind: "video", yt: "rT1o5kQ7anM", date: "2026-12-09", state: "off",
      kr: { title: "12/9 업데이트 영상", desc: "JOY 와 함께 보는 12/9 초월 8성 리우 업데이트" },
      en: { title: "Dec 9 Update Video", desc: "JOY walks through the Dec 9 P8 Liu update" },
      jp: { title: "12/9 アップデート動⁠画", desc: "JOY と見る 12/9 超越8星リウ アップデート" } },
    { id: "video-1202", kind: "video", yt: "7gamz_RwPbo", date: "2026-12-02", state: "off",
      kr: { title: "12/2 업데이트 영상", desc: "JOY 와 함께 보는 12/2 10주년 업데이트" },
      en: { title: "Dec 2 Update Video", desc: "JOY walks through the Dec 2 10th Anniversary update" },
      jp: { title: "12/2 アップデート動⁠画", desc: "JOY と見る 12/2 10周年アップデート" } },
    { id: "video-1125", kind: "video", yt: "XNfnjUJqmLc", date: "2026-11-25", state: "off",
      kr: { title: "11/25 업데이트 영상", desc: "JOY 와 함께 보는 11/25 업데이트" },
      en: { title: "Nov 25 Update Video", desc: "JOY walks through the Nov 25 update" },
      jp: { title: "11/25 アップデート動画", desc: "JOY と見る 11/25 アップデート" } },
    { id: "update-1118", kind: "notice", path: "https://3on3.fsgames.com/newNews/devnote/6969/view", art: "/img/banner/1118-p8-giant-g-{L}.jpg", date: "2026-11-18", state: "off",
      kr: { title: "11/18 업데이트 상세 내용" }, en: { title: "Nov 18 Update Details" }, jp: { title: "11/18 アップデート詳細" } },
    { id: "gameplay", path: "/gameplay/", date: "2026-12-16", state: "live", color: "#7B3FF2", art: "/gameplay/img/bg_stadium.jpg",
      kr: { title: "플레이 환경 개선 가이드", desc: "스탯 조정 · 적용 수정 · 유저 어시스트를 한곳에서" },
      en: { title: "Gameplay Improvements Guide", desc: "Stat changes, refinements and the new player assist in one place" },
      jp: { title: "プレイ環境改善ガイド", desc: "ステータス調整・仕様改善・ユーザーアシストをまとめて確認" } },
    // 12/9 사용자 OK: 12월 밸런스 패치 가이드 연결(12/2 '아직 연결하지 마' 해제)
    { id: "balance", path: "/balance/", date: "2026-12-02", state: "live", color: "#2E6BFF", art: "/balance/img/bg_stadium.jpg",
      kr: { title: "12월 밸런스 패치 가이드", desc: "플로터 · 경기 템포 · 3점슛이 어떻게, 왜 바뀌는지 한곳에서" },
      en: { title: "December Balance Update Guide", desc: "What changes for Floaters, game tempo and 3-point shots, and why" },
      jp: { title: "12月バランス調整ガイド", desc: "フローター・試合のテンポ・3点シュートの変更点とその理由" } },
    { id: "freestyle", path: "/freestyle/", date: "2026-11-18", state: "live", color: "#6E3BF2", art: "/img/links/freestyle-guide.jpg",
      kr: { title: "프리스타일 가이드", desc: "새로워진 프리스타일 — 구매 · 사이클 · 강화와 모션 변경 전 · 후 영상" },
      en: { title: "Freestyle Guide", desc: "The renewed Freestyle — buying, cycles, enhancement and before/after motion videos" },
      jp: { title: "フリースタイルガイド", desc: "リニューアルされたフリースタイル — 購入・サイクル・強化とモーション変更前後の動画" } },
    // 11/18 사용자 지시: 공지 홈 바로가기는 프리스타일·펫 가이드만 → 영상·코트 서밋은 off
    { id: "video-1104", kind: "video", yt: "moRncSnZ8p4", date: "2026-11-04", state: "off",
      kr: { title: "11/4 업데이트 영상", desc: "JOY 와 함께 보는 11/4 업데이트 — 초월 8성 우마왕" },
      en: { title: "Nov 4 Update Video", desc: "JOY walks through the Nov 4 update — Ox Queen P8 Intensive" },
      jp: { title: "11/4 アップデート動画", desc: "JOY と見る 11/4 アップデート — 牛魔王の8星超越" } },
    // 접수 마감 11/13 23:59 PST 지나 past 로 내림(11/17)
    { id: "court-summit-2026", kind: "notice", path: "https://3on3.fsgames.com/newNews/event/6953/view", art: "/img/links/court-summit-2026-{L}.jpg", date: "2026-11-04", state: "off",
      kr: { title: "코트 서밋 2026 사전 질문" }, en: { title: "Court Summit 2026 Questions" }, jp: { title: "コートサミット2026 事前質問" } },
    { id: "pet", path: "/pet/", date: "2026-12-30", state: "live", color: "#FF6A1A", art: "/pet/pet_art.png",
      kr: { title: "펫 가이드", desc: "새로 추가된 서브 능력 재설정, 비용과 방법까지 한곳에서" },
      en: { title: "Pet Guide", desc: "The new Sub Ability Reroll: costs, conditions and how it works, all in one place" },
      jp: { title: "ペットガイド", desc: "新しく追加されたサブ能力の再設定、費用と方法をまとめて確認" } }
  ]
};
