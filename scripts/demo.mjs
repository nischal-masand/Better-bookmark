// `npm run demo`: the app with live reloading, on a sample library built from public links, for
// working on the UI on a computer without the real Chrome profile or the extension.
// `npm run demo -- --reset` starts the sample library over.
import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dataDir = path.join(root, 'demo-data')
const bookmarks = path.join(dataDir, 'Bookmarks')

if (process.argv.includes('--reset')) fs.rmSync(dataDir, { recursive: true, force: true })

// The server reads a copy, so "Apply now" can only ever edit the copy, never the checked-in
// sample. The copy must exist before start: given a missing path, the server quietly falls
// back to the real Chrome profile.
if (!fs.existsSync(bookmarks)) {
  // Start from the saved library, pictures included, so nothing has to be fetched.
  fs.cpSync(path.join(root, 'demo', 'library'), dataDir, { recursive: true })
  fs.copyFileSync(path.join(root, 'demo', 'Bookmarks'), bookmarks)
}

// Port 8799, never 8765. An installed extension talks only to 8765, so on a computer that has
// it, nothing done in the demo can reach the real Chrome. The sample links are copies of real
// bookmarks, so a demo delete on 8765 would match, and remove, the real one.
const env = { ...process.env, BB_PORT: '8799', BB_DATA_DIR: dataDir, BB_BOOKMARKS_PATH: bookmarks }
const child = spawn('npm run dev', { stdio: 'inherit', env, cwd: root, shell: true })
child.on('exit', (code) => process.exit(code ?? 0))
