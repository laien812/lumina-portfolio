import { Link } from 'react-router-dom'

export default function PostCard({ post }) {
  return (
    <article className="post-card">
      <Link to={`/post/${post.slug}`} className="post-card-cover">
        <img src={post.cover} alt={post.title} loading="lazy" />
        <span className="post-card-overlay" />
      </Link>
      <div className="post-card-body">
        <div className="post-card-tags">
          {post.tags.map((t) => (
            <Link key={t} to={`/tag/${encodeURIComponent(t)}`} className="tag-badge">{t}</Link>
          ))}
        </div>
        <h2 className="post-card-title">
          <Link to={`/post/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="post-card-excerpt">{post.excerpt}</p>
        <div className="post-card-meta">
          <span>{post.date}</span>
          {post.location && <span className="dot">·</span>}
          {post.location && <span>{post.location}</span>}
        </div>
      </div>
    </article>
  )
}
