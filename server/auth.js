import crypto from 'crypto'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// 极简 .env 加载（避免引入额外依赖）
// 注意：优先保留进程已有的环境变量（部署平台注入的 ADMIN_PASSWORD / SESSION_SECRET），
// 本地 .env 仅作为开发环境的兜底，避免部署时平台变量被覆盖。
function loadEnv() {
  try {
    const raw = fs.readFileSync(path.join(__dirname, '.env'), 'utf-8')
    raw.split('\n').forEach((line) => {
      const m = line.match(/^\s*([\w-]+)\s*=\s*(.*)\s*$/)
      if (m) {
        const key = m[1]
        if (process.env[key] === undefined) {
          process.env[key] = m[2].replace(/^["']|["']$/g, '')
        }
      }
    })
  } catch {
    /* 没有 .env 就用平台 / 默认值 */
  }
}
loadEnv()

const SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex')
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'lumina2026'
const TOKEN_TTL = 7 * 24 * 3600 * 1000 // 7 天

export function checkPassword(p) {
  return p === ADMIN_PASSWORD
}

export function sign() {
  const payload = Buffer.from(
    JSON.stringify({ sub: 'admin', iat: Date.now() })
  ).toString('base64url')
  const sig = crypto.createHmac('sha256', SECRET).update(payload).digest('base64url')
  return `${payload}.${sig}`
}

export function verify(token) {
  if (!token) return false
  try {
    const [p, s] = token.split('.')
    const expected = crypto.createHmac('sha256', SECRET).update(p).digest('base64url')
    if (!crypto.timingSafeEqual(Buffer.from(s), Buffer.from(expected))) return false
    const data = JSON.parse(Buffer.from(p, 'base64url').toString())
    if (Date.now() - data.iat > TOKEN_TTL) return false
    return true
  } catch {
    return false
  }
}
