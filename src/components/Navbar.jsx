import { NavLink, Link } from 'react-router-dom'
import { siteConfig } from '../lib/site.js'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="brand-mark" />
          <span className="brand-text">
            {siteConfig.name}
            <em>{siteConfig.nameEn}</em>
          </span>
        </Link>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            作品集
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            关于 / 简历
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')}>
            管理
          </NavLink>
        </div>
      </div>
    </nav>
  )
}
