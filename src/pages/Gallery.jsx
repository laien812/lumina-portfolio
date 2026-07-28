import { useEffect, useMemo, useState } from 'react'
import { getWorks } from '../lib/api.js'
import { siteConfig } from '../lib/site.js'
import WorkCard from '../components/WorkCard.jsx'
import Lightbox from '../components/Lightbox.jsx'

export default function Gallery() {
  const [works, setWorks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [active, setActive] = useState('全部')
  const [lbIndex, setLbIndex] = useState(null)

  useEffect(() => {
    getWorks()
      .then(setWorks)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const categories = useMemo(() => {
    const set = new Set()
    works.forEach((w) => w.category && set.add(w.category))
    return ['全部', ...set]
  }, [works])

  const visible = useMemo(
    () => (active === '全部' ? works : works.filter((w) => w.category === active)),
    [works, active]
  )

  function nav(dir) {
    setLbIndex((i) => {
      const n = i + dir
      if (n < 0) return visible.length - 1
      if (n >= visible.length) return 0
      return n
    })
  }

  return (
    <>
      <section className="hero hero-compact">
        <div className="container">
          <p className="hero-kicker">PORTFOLIO</p>
          <h1 className="hero-title">{siteConfig.name} · 作品集</h1>
          <p className="hero-sub">{siteConfig.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery-head">
            <h2 className="section-title">作品</h2>
            <div className="tag-filter">
              {categories.map((c) => (
                <button
                  key={c}
                  className={`chip ${active === c ? 'chip-on' : ''}`}
                  onClick={() => setActive(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {loading && <p className="empty">加载中…</p>}
          {error && <p className="empty">出错了：{error}</p>}
          {!loading && !works.length && (
            <div className="empty-block">
              <p>还没有作品。</p>
              <p className="empty-sub">去「管理」页登录后即可在这里上传你的作品。</p>
              <a className="btn" href="/admin">前往上传 →</a>
            </div>
          )}

          <div className="work-grid">
            {visible.map((w) => (
              <WorkCard
                key={w.id}
                work={w}
                onOpen={() => setLbIndex(visible.indexOf(w))}
              />
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        works={visible}
        index={lbIndex}
        onClose={() => setLbIndex(null)}
        onNav={nav}
      />
    </>
  )
}
