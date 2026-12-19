// Credit: voip engine adapted from @rexxhayanasidev/elaina-baileys (RexxHayanasi);
// see CREDITS.md. The WASM binary ships base64-encoded (in parts) so it can be
// pushed through text-only tooling; this script restores it on install.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const pkgDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'voip', 'pkg')
const wasm = join(pkgDir, 'baileys_voip_bg.wasm')
if (!existsSync(wasm)) {
    const parts = readdirSync(pkgDir).filter(f => f.startsWith('baileys_voip_bg.wasm.b64.part')).sort()
    if (parts.length) {
        const encoded = parts.map(f => readFileSync(join(pkgDir, f), 'utf8')).join('').replace(/\s/g, '')
        writeFileSync(wasm, Buffer.from(encoded, 'base64'))
        console.log('baileys-caller: decoded voip/pkg/baileys_voip_bg.wasm')
    }
}
