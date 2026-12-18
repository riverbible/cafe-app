import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router'
import { menus } from '../data/menu';
import type { Menu } from '../type';

type DetailPageProps={
  onAdd:(menu:Menu,count:number)=>void
}

const DetailPage = ({ onAdd }:DetailPageProps) => {
  const { id } = useParams();
  const [count, setCount] = useState(1)
  const navigate = useNavigate()
  const menu = menus.find((m) => m.id == Number(id))

  if (!menu) {
    return (
      <div className="empty">
        <p>없는 메뉴에요😅</p>
        <Link to={'/'} className='btn'>홈으로 가기</Link>
      </div>
    )
  }

  const handleAdd = () => {
    onAdd(menu, count)
    navigate('/cart')
  }

  return (
    <div>
      <p className="back">
        <Link to={"/"}>메뉴로 돌아가기</Link>
      </p>
      <section className='detail'>
        <p className="image" style={{ backgroundColor: menu.color }}>
          {menu.emoji}
        </p>
        <div className="info">
          <h2 className="name">{menu.name}</h2>
          <p className="price">{menu.price.toLocaleString()}원</p>
          <p className="text">{menu.desc}</p>
        </div>
        <div className="qty-row">
          <span>수량</span>
          <div className="qty">
            <button onClick={() => setCount(count - 1)} disabled={count === 1}>-</button>
            <span>{count}</span>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>
        </div>
        <button className="btn full" onClick={handleAdd}>
          {(menu.price * count).toLocaleString()}원 담기
        </button>
      </section>
    </div>
  )
}

export default DetailPage
