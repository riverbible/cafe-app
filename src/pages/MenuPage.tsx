import { useEffect, useRef } from 'react'
import { menus, categories } from '../data/menu'
import { Link, useSearchParams } from 'react-router';
import type { Tab } from '../type';

const MenuPage = () => {
  // const [category, setCategory] = useState('전체');
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "전체"

  const selectCategory = (c:Tab) => {
    if (c === '전체') {
      setSearchParams([]);
    } else {
      setSearchParams({ category: c })
    }
  }

  const showMenus =
    category === '전체' ? menus : menus.filter((m) => m.category == category);

  // 1. 탭 영역을 가리킬 ref 생성 (HTMLDivElement 타입 지정)
  const tabsRef = useRef<HTMLDivElement>(null);

  // 2. 일반 휠 스크롤 -> 가로 스크롤 변환 (기존 세로 스크롤 정지)
  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;

    let targetScroll = el.scrollLeft;
    let isAnimating = false;

    const smoothScroll = () => {
      const diff = targetScroll - el.scrollLeft;

      if (Math.abs(diff) < 0.5) {
        el.scrollLeft = targetScroll;
        isAnimating = false;
        return;
      }

      el.scrollLeft += diff * 0.15;
      requestAnimationFrame(smoothScroll);
    };

    // WheelEvent 타입 지정
    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY !== 0) {
        e.preventDefault();

        if (!isAnimating) {
          targetScroll = el.scrollLeft;
        }

        targetScroll += e.deltaY * 0.5;

        const maxScroll = el.scrollWidth - el.clientWidth;
        targetScroll = Math.max(-10, Math.min(targetScroll, maxScroll + 10));

        if (!isAnimating) {
          isAnimating = true;
          requestAnimationFrame(smoothScroll);
        }
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      el.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <div>
      <h2 className="page-title">메뉴를 골라주세요</h2>
      <p className="desc">
        카드를 누르면 상세 화면으로 이동해요
      </p>
      <div className="tabs" ref={tabsRef}>
        {categories.map((c) => (
          <button
            key={c}
            className={c === category ? 'tab active' : 'tab'}
            onClick={() => selectCategory(c)}>
            {c}
          </button>
        ))}
      </div>
      <ul className="menu-grid">
        {showMenus.map((m) => (
          <li key={m.id} className='menu-card'>
            <Link to={`/menu/${m.id}`}>
              <p className="image" style={{ backgroundColor: m.color }}>
                {m.emoji}
              </p>
              <h3 className='name'>{m.name}</h3>
              <p className="price">{m.price.toLocaleString()}원</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default MenuPage
