export default function WorkCard({ work, onOpen }) {
  return (
    <button className="work-card" onClick={() => onOpen(work)}>
      <span className="work-card-cover">
        <img src={work.url} alt={work.title} loading="lazy" />
        {work.category && <span className="work-card-cat">{work.category}</span>}
        {work.pinned && <span className="work-card-pin">📌 置顶</span>}
      </span>
      <span className="work-card-body">
        <span className="work-card-title">{work.title || '未命名作品'}</span>
        {work.description && (
          <span className="work-card-desc">{work.description}</span>
        )}
      </span>
    </button>
  )
}
