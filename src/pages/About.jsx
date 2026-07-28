import { siteConfig, resume } from '../lib/site.js'

export default function About() {
  return (
    <section className="section">
      <div className="container about-wrap">
        <header className="about-head">
          <img className="about-avatar" src={siteConfig.avatar} alt={siteConfig.name} />
          <div>
            <h1 className="about-name">{siteConfig.name}</h1>
            <p className="about-role">{siteConfig.role}</p>
            <p className="about-bio">{siteConfig.intro}</p>
            <div className="about-contact">
              <span>📍 {siteConfig.location}</span>
              {siteConfig.email && <span>✉️ {siteConfig.email}</span>}
              {siteConfig.phone && <span>📞 {siteConfig.phone}</span>}
            </div>
            <div className="about-actions">
              {siteConfig.resumeFile && (
                <a className="btn" href={siteConfig.resumeFile} download>
                  下载简历 PDF
                </a>
              )}
              {siteConfig.social.map((s) => (
                <a key={s.label} className="btn btn-ghost" href={s.url} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </header>

        <div className="about-block">
          <h2 className="about-subtitle">擅长领域</h2>
          <div className="skill-cloud">
            {resume.skills.map((s) => (
              <span key={s} className="chip chip-on">{s}</span>
            ))}
          </div>
        </div>

        <div className="about-block">
          <h2 className="about-subtitle">工作经历</h2>
          <ul className="timeline">
            {resume.experience.map((e, i) => (
              <li key={i}>
                <div className="tl-period">{e.period}</div>
                <div className="tl-role">{e.role}</div>
                <div className="tl-org">{e.org}</div>
                <p className="tl-desc">{e.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-block">
          <h2 className="about-subtitle">合作与客户</h2>
          <div className="skill-cloud">
            {resume.clients.map((c) => (
              <span key={c} className="chip">{c}</span>
            ))}
          </div>
        </div>

        <div className="about-block">
          <h2 className="about-subtitle">教育背景</h2>
          <ul className="timeline">
            {resume.education.map((e, i) => (
              <li key={i}>
                <div className="tl-period">{e.period}</div>
                <div className="tl-role">{e.school}</div>
                <div className="tl-org">{e.major}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
