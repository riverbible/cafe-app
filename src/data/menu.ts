import type { Menu, Tab } from "../type";

// 카테고리 탭에 보여 줄 이름 ("전체"는 모든 메뉴)
export const categories: Tab[] = ["전체", "커피", "차·라테", "에이드·스무디", "파르페", "아이스크림"];

// category는 위 categories 중 하나예요
export const menus: Menu[] = [
  // 참고 코드에 있던 대표 메뉴 5종
  { id: 1, name: "아이스티", category: "차·라테", price: 3500, emoji: "🧊", color: "#E0F2FE", desc: "얼음 동동 띄워 더 시원하고 달콤한 복숭아 아이스티예요." },
  { id: 2, name: "아이스 아메리카노", category: "커피", price: 4000, emoji: "☕", color: "#F1F5F9", desc: "진한 에스프레소에 얼음과 시원한 물을 더한 인기 메뉴예요." },
  { id: 3, name: "딸기 쉐이크", category: "에이드·스무디", price: 5000, emoji: "🍓", color: "#FCE7F3", desc: "상큼한 딸기와 부드러운 우유 아이스크림을 함께 갈았어요." },
  { id: 4, name: "쿠키 앤 크림 파르페", category: "파르페", price: 5500, emoji: "🍪", color: "#EDE9FE", desc: "바삭한 초코 쿠키와 시원한 바닐라 아이스크림이 어우러진 파르페예요." },
  { id: 5, name: "레몬 에이드", category: "에이드·스무디", price: 4500, emoji: "🍋", color: "#FEF9C3", desc: "상큼한 생레몬과 톡 쏘는 탄산수가 만나 갈증을 날려줘요." },

  // 커피 & 차·라테 & 에이드·스무디
  { id: 6, name: "아이스 카페라테", category: "커피", price: 4500, emoji: "🥛", color: "#E0E7FF", desc: "차가운 우유 위로 진한 에스프레소가 부드럽게 퍼지는 라테예요." },
  { id: 7, name: "아이스 바닐라 라테", category: "커피", price: 5000, emoji: "🍨", color: "#FAF5FF", desc: "달콤한 바닐라 시럽과 얼음이 어우러져 시원하게 즐기는 라테예요." },
  { id: 8, name: "아이스 카라멜 마키아토", category: "커피", price: 5500, emoji: "🍮", color: "#FFF7ED", desc: "시원한 우유와 에스프레소 위에 달콤한 카라멜 드리즐을 올렸어요." },
  { id: 9, name: "아이스 녹차 라테", category: "차·라테", price: 5000, emoji: "🍵", color: "#ECFDF5", desc: "쌉싸름한 제주 녹차와 차가운 우유가 깔끔하게 어우러져요." },
  { id: 10, name: "아이스 초코 라테", category: "차·라테", price: 5000, emoji: "🍫", color: "#F3E8FF", desc: "얼음 가득 담아 마지막 한 모금까지 진하고 시원한 초코 라테예요." },
  { id: 11, name: "아이스 밀크티", category: "차·라테", price: 5000, emoji: "🧋", color: "#F8FAFC", desc: "진하게 냉침한 홍차와 고소한 우유가 만난 시원한 밀크티예요." },
  { id: 12, name: "자몽 에이드", category: "에이드·스무디", price: 5500, emoji: "🍊", color: "#FFE4E6", desc: "톡 터지는 자몽 알갱이와 시원한 탄산이 어우러진 에이드예요." },
  { id: 13, name: "청포도 에이드", category: "에이드·스무디", price: 5500, emoji: "🍇", color: "#F0FDF4", desc: "달콤한 청포도 과즙에 얼음을 가득 채운 청량한 에이드예요." },
  { id: 14, name: "망고 스무디", category: "에이드·스무디", price: 5500, emoji: "🥭", color: "#FFFBEB", desc: "열대 망고를 얼음과 함께 곱게 갈아 만든 시원한 스무디예요." },

  // 파르페 & 아이스크림
  { id: 15, name: "딸기 생크림 파르페", category: "파르페", price: 6000, emoji: "🍧", color: "#FFE4E6", desc: "달콤한 딸기와 부드러운 생크림, 시리얼을 층층이 쌓아 올린 파르페예요." },
  { id: 16, name: "초코 브라우니 파르페", category: "파르페", price: 6000, emoji: "🍫", color: "#FDF2E9", desc: "꾸덕한 브라우니 조각과 초코 아이스크림이 가득 들어간 파르페예요." },
  { id: 17, name: "바닐라 아이스크림", category: "아이스크림", price: 3500, emoji: "🍦", color: "#FEF3C7", desc: "진한 우유 풍미가 가득한 부드럽고 달콤한 기본 아이스크림이에요." },
  { id: 18, name: "초코 젤라또", category: "아이스크림", price: 4500, emoji: "🍨", color: "#F5F5F4", desc: "꾸덕하고 쫀득한 식감이 매력적인 진한 다크초코 젤라또예요." },
];