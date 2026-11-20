import { useState } from 'react'

const menu = ['About Us', 'Products', 'Booking', 'Locations']

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#" className="logo">
          <svg className="logo-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 1.5C12 1.5 3.5 10.5 3.5 15.5a8.5 8.5 0 0 0 17 0C20.5 10.5 12 1.5 12 1.5Z"
              fill="#f7941d"
            />
            <path d="M12 7.5C10 10 7 13 7 15.6a5 5 0 0 0 5 5Z" fill="#fff" />
          </svg>
          FPT Aptech
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <div className={`header-nav ${open ? 'open' : ''}`}>
          <nav>
            <ul className="menu">
              {menu.map((item) => (
                <li key={item}>
                  <a href="#">{item}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="auth">
            <button className="btn btn-primary">Sign In</button>
            <button className="btn btn-outline">Sign Up</button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
