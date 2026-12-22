// Concatenates AI Vastra's global stylesheets into public/_av/theme.css, which only the "aivastra" theme links.
// (Imported CSS is always bundled globally by Next, and these files restyle body/main/h1 with !important.)
import fs from 'node:fs'
const files = ['src/app/(frontend)/theme.css', 'src/app/(frontend)/design.css', 'src/ui/ui.css', 'src/ui/dark.css']
fs.mkdirSync('public/_av', { recursive: true })
fs.writeFileSync('public/_av/theme.css', files.map((f) => `/* ${f} */\n${fs.readFileSync(f, 'utf8')}`).join('\n'))
