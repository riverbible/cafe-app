export type Category = "커피" | "차·라테" | "에이드·스무디" | "파르페" | "아이스크림"

export type Tab = "전체" | Category

export type Menu = {
  id: number,
  name: string,
  category: string,
  price: number,
  emoji: string,
  color: string,
  desc: string
}

export type CartItem = Menu & { count: number }

export type OrderInfo={count:number, total:number}