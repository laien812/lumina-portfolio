import { useEffect } from 'react'

export default function Lightbox({ works, index, onClose, onNav }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onNav])

  if (index == null) return null
  const work = works[index]
  if (!work) return null

  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lb-close" onClick={onClose} aria-label="关闭">×</button>
      <button
        className="lb-nav lb-prev"
        onClick={(e) => {
          e.stopPropagation()
          onNav(-1)
        }}
        aria-label="上一张"
      >
        ‹
      </button>
      <figure className="lb-figure" onClick={(e) => e.stopPropagation()}>
        <img src={work.url} alt={work.title} />
        <figcaption className="lb-caption">
          <div className="lb-meta">
            {work.title && <strong>{work.title}</strong>}
            {work.category && <span className="lb-cat">#{work.category}</span>}
          </div>
          {work.description && <p>{work.description}</p>}
          {work.tags?.length > 0 && (
            <div className="lb-tags">
              {work.tags.map((t) => (
                <span key={t} className="tag-badge">#{t}</span>
              ))}
            </div>
          )}
        </figcaption>
      </figure>
      <button
        className="lb-nav lb-next"
        onClick={(e) => {
          e.stopPropagation()
          onNav(1)
        }}
        aria-label="下一张"
      >
        ›
      </button>
    </div>
  )
}
