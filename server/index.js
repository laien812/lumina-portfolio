import express from 'express'
import cors from 'cors'
import multer from 'multer'
import crypto from 'crypto'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { ensureDirs, getWorks, addWork, deleteWork, togglePin, UPLOAD_DIR } from './store.js'
import { checkPassword, sign, verify } from './auth.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = process.env.PORT || 8787
ensureDirs()

const app = express()
app.use(cors())
app.use(express.json())

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg'
    cb(null, `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`)
  },
})
const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 }, // 单张上限 15MB
  fileFilter: (req, file, cb) => {
    if (/image\//.test(file.mimetype)) cb(null, true)
    else cb(new Error('仅支持图片文件'))
  },
})

// ----- 公开接口 -----
app.get('/api/works', (req, res) => res.json(getWorks()))
app.use('/uploads', express.static(UPLOAD_DIR))

// ----- 登录 -----
app.post('/api/login', (req, res) => {
  const { password } = req.body || {}
  if (checkPassword(password)) return res.json({ token: sign() })
  res.status(401).json({ error: '密码错误' })
})

// 校验当前 token 是否有效（前端启动时用来恢复登录态）
app.get('/api/me', (req, res) => {
  const h = req.headers.authorization || ''
  const token = h.startsWith('Bearer ') ? h.slice(7) : ''
  res.json({ ok: verify(token) })
})

// ----- 鉴权中间件 -----
function auth(req, res, next) {
  const h = req.headers.authorization || ''
  const token = h.startsWith('Bearer ') ? h.slice(7) : ''
  if (verify(token)) return next()
  res.status(401).json({ error: '未授权，请先登录' })
}

// ----- 上传作品（需登录） -----
app.post('/api/works', auth, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: '请选择一张图片' })
  const { title = '', category = '', description = '', tags = '', createdAt = '' } = req.body
  const tagArr = String(tags)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  const work = {
    id: crypto.randomUUID(),
    title: (title || '').trim() || path.parse(req.file.originalname).name,
    category,
    description,
    tags: tagArr,
    pinned: false,
    filename: req.file.filename,
    url: `/uploads/${req.file.filename}`,
    size: req.file.size,
    createdAt: createdAt || new Date().toISOString().slice(0, 10),
    ts: Date.now(),
  }
  addWork(work)
  res.json(work)
})

// ----- 切换置顶（需登录） -----
app.patch('/api/works/:id/pin', auth, (req, res) => {
  const w = togglePin(req.params.id)
  if (!w) return res.status(404).json({ error: '未找到该作品' })
  res.json(w)
})

// ----- 删除作品（需登录） -----
app.delete('/api/works/:id', auth, (req, res) => {
  const ok = deleteWork(req.params.id)
  if (ok) return res.json({ ok: true })
  res.status(404).json({ error: '未找到该作品' })
})

// ----- 生产环境托管前端构建产物 -----
const distDir = path.join(__dirname, '..', 'dist')
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir))
  app.get('*', (req, res) => res.sendFile(path.join(distDir, 'index.html')))
}

app.listen(PORT, () => {
  console.log(`✅ 后端已启动: http://localhost:${PORT}`)
})
