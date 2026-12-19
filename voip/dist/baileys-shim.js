/**
 * Credit: this VoIP tree is adapted from the `voip` subpath of
 * `@rexxhayanasidev/elaina-baileys` by RexxHayanasi
 * (https://github.com/rexxzyid/elaina-baileys), which ports
 * `baileys-voip` 0.1.1 by WhiskeySockets (MIT) — calling engine:
 * whatsapp-rust compiled to WebAssembly
 * (https://github.com/oxidezap/whatsapp-rust).
 * Full credit: see ../../CREDITS.md. Do not remove this notice.
 *
 * Adaptation for baileys-caller: upstream imports the host Baileys
 * distribution's internals via relative paths. Here those internals are
 * resolved from whichever Baileys package is installed next to this one
 * (`baileys`, `@whiskeysockets/baileys`, or the Elaina distribution),
 * so the caller works on a stock Baileys socket without the full fork.
 */

const CANDIDATES = [
    ['baileys', 'lib/Utils/auth-utils.js', 'lib/Defaults/index.js', 'lib/Utils/validate-connection.js', 'lib/Utils/tc-token-utils.js', 'lib/WABinary'],
    ['@whiskeysockets/baileys', 'lib/Utils/auth-utils.js', 'lib/Defaults/index.js', 'lib/Utils/validate-connection.js', 'lib/Utils/tc-token-utils.js', 'lib/WABinary'],
    ['@rexxhayanasidev/elaina-baileys', 'src/auth/utils.js', 'src/Defaults/index.js', 'src/protocol/validate-connection.js', 'src/protocol/tc-token.js', 'src/WABinary']
]

let resolved = null
let lastError = null
for (const [pkg, auth, defaults, validate, tcToken, wabinary] of CANDIDATES) {
    try {
        const [authMod, defaultsMod, validateMod, tcMod, decodeMod, encodeMod, jidMod] = await Promise.all([
            import(`${pkg}/${auth}`),
            import(`${pkg}/${defaults}`),
            import(`${pkg}/${validate}`),
            import(`${pkg}/${tcToken}`),
            import(`${pkg}/${wabinary}/decode.js`),
            import(`${pkg}/${wabinary}/encode.js`),
            import(`${pkg}/${wabinary}/jid-utils.js`)
        ])
        resolved = { authMod, defaultsMod, validateMod, tcMod, decodeMod, encodeMod, jidMod }
        break
    } catch (err) {
        lastError = err
    }
}

if (!resolved) {
    throw new Error(
        'baileys-caller/voip: could not load Baileys internals. Install `baileys` or `@whiskeysockets/baileys` next to baileys-caller. ' +
        `Last error: ${lastError?.message || lastError}`
    )
}

export const assertMeId = resolved.authMod.assertMeId
export const DEF_TAG_PREFIX = resolved.defaultsMod.DEF_TAG_PREFIX
export const encodeSignedDeviceIdentity = resolved.validateMod.encodeSignedDeviceIdentity
export const issueTcTokenIfNeeded = resolved.tcMod.issueTcTokenIfNeeded
export const readTcToken = resolved.tcMod.readTcToken
export const decodeBinaryNode = resolved.decodeMod.decodeBinaryNode
export const encodeBinaryNode = resolved.encodeMod.encodeBinaryNode
export const isHostedLidUser = resolved.jidMod.isHostedLidUser
export const isHostedPnUser = resolved.jidMod.isHostedPnUser
export const isLidUser = resolved.jidMod.isLidUser
export const isPnUser = resolved.jidMod.isPnUser
export const jidDecode = resolved.jidMod.jidDecode
export const jidEncode = resolved.jidMod.jidEncode
export const jidNormalizedUser = resolved.jidMod.jidNormalizedUser
export const transferDevice = resolved.jidMod.transferDevice
