import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container section" style={{ textAlign: 'center', padding: '6rem 1rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>404</h1>
      <p className="empty">页面走丢了。</p>
      <Link to="/" className="back-link">← 回到作品集</Link>
    </div>
  )
}
