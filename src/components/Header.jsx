import React from 'react'
import { Link, NavLink } from 'react-router'

const Header = () => {
  return (
    <header>
      <h1><Link to={'/'}>☕오늘의 카페</Link></h1>
      <nav className="nav">
        <NavLink to={'/'} end>메뉴</NavLink>
        <NavLink to={'/cart'}>장바구니
          <span className="badge">
            1
          </span>
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
