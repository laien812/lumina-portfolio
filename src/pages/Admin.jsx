import { useEffect, useRef, useState } from 'react'
import { checkAuth, login, getWorks, uploadWork, deleteWork, togglePin, clearToken } from '../lib/api.js'

export default function Admin() {
  const [authed, setAuthed] = useState(false)
  const [checking, setChecking] = useState(true)
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')

  const [works, setWorks] = useState([])
  const [files, setFiles] = useState([]) // [{ id, file, preview }]
  const [drag, setDrag] = useState(false)
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const fileRef = useRef(null)

  useEffect(() => {
    checkAuth()
      .then((ok) => setAuthed(ok))
      .finally(() => setChecking(false))
  }, [])

  useEffect(() => {
    if (authed) refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed])

  function refresh() {
    getWorks()
      .then(setWorks)
      .catch(() => setWorks([]))
  }

  async function handleLogin(e) {
    e.preventDefault()
    setAuthError('')
    try {
      await login(password)
      setAuthed(true)
      setPassword('')
    } catch (err) {
      setAuthError(err.message)
    }
  }

  // 把选中的 / 拖入的文件加入待上传列表（仅保留图片）
  function addFiles(list) {
    const arr = Array.from(list).filter((f) => f.type.startsWith('image/'))
    if (!arr.length) return
    const next = arr.map((f) => ({
      id: crypto.randomUUID(),
      file: f,
      preview: URL.createObjectURL(f),
    }))
    setFiles((prev) => [...prev, ...next])
    setMsg('')
  }

  function removeFile(id) {
    setFiles((prev) => {
      const rm = prev.find((x) => x.id === id)
      if (rm) URL.revokeObjectURL(rm.preview)
      return prev.filter((x) => x.id !== id)
    })
  }

  async function handleUploadAll(e) {
    e.preventDefault()
    if (!files.length) {
      setMsg('请先选择或拖入图片')
      return
    }
    setBusy(true)
    setMsg('')
    let okCount = 0
    try {
      for (const item of files) {
        const fd = new FormData()
        fd.append('image', item.file)
        fd.append('category', category)
        fd.append('description', description)
        fd.append('tags', tags)
        await uploadWork(fd)
        okCount++
      }
      setMsg(`✅ 成功上传 ${okCount} 张作品`)
      files.forEach((f) => URL.revokeObjectURL(f.preview))
      setFiles([])
      setCategory('')
      setDescription('')
      setTags('')
      refresh()
    } catch (err) {
      setMsg(`❌ 已上传 ${okCount} 张，失败：${err.message}`)
      if (err.message.includes('未授权')) {
        clearToken()
        setAuthed(false)
      }
    } finally {
      setBusy(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('确定删除这件作品吗？此操作不可恢复。')) return
    try {
      await deleteWork(id)
      refresh()
    } catch (err) {
      alert(err.message)
    }
  }

  async function handleTogglePin(w) {
    try {
      await togglePin(w.id)
      refresh()
    } catch (err) {
      alert(err.message)
      if (err.message.includes('未授权')) {
        clearToken()
        setAuthed(false)
      }
    }
  }

  function handleLogout() {
    clearToken()
    setAuthed(false)
    setWorks([])
  }

  if (checking) {
    return (
      <div className="container section">
        <p className="empty">检查登录状态…</p>
      </div>
    )
  }

  // 未登录：显示密码登录
  if (!authed) {
    return (
      <div className="container section admin-login-wrap">
        <div className="admin-login">
          <h1 className="about-subtitle">管理后台</h1>
          <p className="empty-sub">请输入管理密码以进入上传界面。</p>
          <form onSubmit={handleLogin} className="login-form">
            <input
              type="password"
              placeholder="管理密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
            <button className="btn" type="submit">登录</button>
          </form>
          {authError && <p className="form-error">{authError}</p>}
          <p className="empty-sub" style={{ marginTop: 16 }}>
            初次使用？默认密码在 <code>server/.env</code> 的 <code>ADMIN_PASSWORD</code> 中，请务必改成你自己的强密码。
          </p>
        </div>
      </div>
    )
  }

  // 已登录：上传 + 管理
  return (
    <section className="section">
      <div className="container">
        <div className="gallery-head">
          <h1 className="section-title">管理作品</h1>
          <button className="btn btn-ghost" onClick={handleLogout}>退出登录</button>
        </div>

        <div className="admin-grid">
          <form className="upload-form" onSubmit={handleUploadAll}>
            <h2 className="about-subtitle">上传新作品</h2>
            <div
              className={`upload-drop ${drag ? 'drag' : ''}`}
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files) }}
            >
              {files.length ? (
                <div className="thumb-grid">
                  {files.map((f) => (
                    <div key={f.id} className="thumb">
                      <img src={f.preview} alt="" />
                      <button
                        type="button"
                        className="thumb-x"
                        title="移除"
                        onClick={(e) => { e.stopPropagation(); removeFile(f.id) }}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  <span className="thumb-add">+ 继续添加</span>
                </div>
              ) : (
                <span>点击选择，或把图片拖到这里<br />（支持多张，单张 ≤ 15MB）</span>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={(e) => { addFiles(e.target.files); e.target.value = '' }}
            />
            <input
              type="text"
              placeholder="分类（如：人像 / 风光 / 商业，应用于全部）"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <textarea
              placeholder="描述（可选，应用于全部）"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <input
              type="text"
              placeholder="标签，用逗号分隔（可选，应用于全部）"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
            <button className="btn" type="submit" disabled={busy || !files.length}>
              {busy ? '上传中…' : files.length ? `批量上传 ${files.length} 张` : '请先选择图片'}
            </button>
            <p className="empty-sub">提示：标题留空时，系统会自动使用图片文件名作为标题。</p>
            {msg && <p className="form-msg">{msg}</p>}
          </form>

          <div className="manage-list">
            <h2 className="about-subtitle">已上传（{works.length}）</h2>
            <p className="empty-sub">点「置顶」可让该作品排在画廊最前面。</p>
            {works.length === 0 && <p className="empty-sub">还没有作品。</p>}
            <ul>
              {works.map((w) => (
                <li key={w.id}>
                  <img src={w.url} alt={w.title} />
                  <div className="manage-info">
                    <strong>
                      {w.title || '未命名'}
                      {w.pinned && <span className="pin-flag">置顶</span>}
                    </strong>
                    <span>{w.category || '未分类'} · {w.createdAt}</span>
                  </div>
                  <div className="manage-actions">
                    <button className="btn-pin" onClick={() => handleTogglePin(w)}>
                      {w.pinned ? '取消置顶' : '置顶'}
                    </button>
                    <button className="btn-del" onClick={() => handleDelete(w.id)}>
                      删除
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
