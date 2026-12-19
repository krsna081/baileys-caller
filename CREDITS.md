# Credits

## `voip/` — call-manager engine (added in 1.1.0)

The `voip/` tree in this package is **adapted from the `voip` subpath of
[`@rexxhayanasidev/elaina-baileys`](https://www.npmjs.com/package/@rexxhayanasidev/elaina-baileys)
by RexxHayanasi** — https://github.com/rexxzyid/elaina-baileys — with full credit
to its author for packaging and maintaining that integration. Thank you! 🙏

That tree is itself a port of **`baileys-voip` 0.1.1 by WhiskeySockets** (MIT),
whose calling engine is **[whatsapp-rust](https://github.com/oxidezap/whatsapp-rust)**
compiled to WebAssembly (signaling, SRTP, MLow/Opus codecs, group mixer,
H.264 packetization). The bundled `voip/pkg/baileys_voip_bg.wasm` is the
upstream binary, unmodified. Upstream documentation is preserved in
`voip/UPSTREAM-README.md` and `voip/DESIGN.md`; upstream MIT terms apply to
that tree.

### What baileys-caller changed

- Only the VoIP tree was taken — **not** the full Elaina Baileys fork.
  No MessageBuilder, no donate-link injection, no auto-follow behaviour.
- `voip/dist/baileys-shim.js` was rewritten so the engine resolves Baileys
  internals from whichever Baileys package is installed (`baileys`,
  `@whiskeysockets/baileys`, or `@rexxhayanasidev/elaina-baileys`) instead of
  relative paths inside the Elaina distribution. This lets it run on a stock
  Baileys socket.
- Credit headers were added to `voip/dist/index.js` and
  `voip/dist/baileys-shim.js`.

## Original baileys-caller engine

The root SDK (`makeVoipClient`, WhatsApp Web WASM stack) is maintained by
Krisna Ady S. (krsna081), MIT.
