import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
// 部署时可用环境变量挂载持久卷，例如 Railway 挂 /data、Render 挂 /var/data
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data')
const DATA_FILE = path.join(DATA_DIR, 'works.json')
export const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, 'uploads')

export function ensureDirs() {
  fs.mkdirSync(DATA_DIR, { recursive: true })
  fs.mkdirSync(UPLOAD_DIR, { recursive: true })
  if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]')
}

// 置顶作品排在最前，其余按上传时间（ts）倒序
function sortWorks(list) {
  return [...list].sort((a, b) => {
    const pa = a.pinned ? 1 : 0
    const pb = b.pinned ? 1 : 0
    if (pa !== pb) return pb - pa
    const ta = a.ts || 0
    const tb = b.ts || 0
    if (ta || tb) return tb - ta
    return 0
  })
}

export function getWorks() {
  try {
    return sortWorks(JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8')))
  } catch {
    return []
  }
}

export function saveWorks(list) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2))
}

export function addWork(work) {
  const list = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
  list.unshift(work)
  saveWorks(list)
  return work
}

export function deleteWork(id) {
  const list = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
  const w = list.find((x) => x.id === id)
  if (!w) return false
  const next = list.filter((x) => x.id !== id)
  saveWorks(next)
  try {
    fs.unlinkSync(path.join(UPLOAD_DIR, w.filename))
  } catch {
    /* 图片可能已不存在，忽略 */
  }
  return true
}

// 切换某个作品的置顶状态，返回更新后的作品
export function togglePin(id) {
  const list = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
  const w = list.find((x) => x.id === id)
  if (!w) return null
  w.pinned = !w.pinned
  saveWorks(list)
  return w
}
