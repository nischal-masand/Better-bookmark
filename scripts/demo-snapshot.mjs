// Saves the filled-in sample library as the starting point for new `npm run demo` runs, so the
// pictures show without fetching anything, offline or behind a network that blocks it.
// To refresh: delete demo/library, `npm run demo -- --reset`, wait until
// http://127.0.0.1:8799/api/status shows `"pending":0` under `queue`, stop the demo, then
// `node scripts/demo-snapshot.mjs`.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import Database from 'better-sqlite3'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const from = path.join(root, 'demo-data')
const to = path.join(root, 'demo', 'library')

fs.rmSync(to, { recursive: true, force: true })
fs.mkdirSync(to, { recursive: true })
for (const dir of ['thumbs', 'icons']) {
  fs.cpSync(path.join(from, dir), path.join(to, dir), { recursive: true })
}

// VACUUM INTO writes one self-contained file, with anything still in the WAL folded in.
const out = path.join(to, 'bookmarks.db')
const source = new Database(path.join(from, 'bookmarks.db'), { readonly: true })
source.exec(`VACUUM INTO '${out.replaceAll("'", "''")}'`)
source.close()

// A page's full text is the site's own writing and stays out of a public repository. Titles,
// descriptions and pictures are what any link preview shows. Search still covers those.
const db = new Database(out)
// 'optimize' merges the search index so the words of the old text are really gone, not just
// marked deleted.
db.exec(`
  UPDATE content SET text = NULL;
  UPDATE bookmarks_fts SET text = '';
  INSERT INTO bookmarks_fts(bookmarks_fts) VALUES ('optimize');
  VACUUM;
`)
db.close()
console.log(`Saved ${to}`)
