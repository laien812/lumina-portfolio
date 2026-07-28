import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import { siteConfig } from '../lib/site.js'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function Layout({ children }) {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>{children}</main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <span className="footer-brand">{siteConfig.name} · {siteConfig.role}</span>
            <span className="footer-meta">© {new Date().getFullYear()} {siteConfig.name}. 保留所有权利。</span>
          </div>
          <div className="footer-nav">
            <a href="/">作品集</a>
            <a href="/about">关于</a>
            <a href="/admin">管理</a>
          </div>
        </div>
      </footer>
    </>
  )
}
