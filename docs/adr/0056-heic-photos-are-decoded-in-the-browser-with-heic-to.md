# HEIC photos are decoded in the browser with `heic-to`

iPhones store photos as HEIC, which few browsers can draw, and the upload resizes every photo on a
canvas first (#2141). No package already in the stack decodes HEIC, so the owner approved one named
exception to the dependency freeze (SPEC §3): `heic-to`, pinned exactly, LGPL-3.0.

## Rules

- The package's `csp` build is imported with `?url`, so the bundler publishes the file byte for byte
  instead of bundling or minifying it. The library stays separate and replaceable, as the LGPL asks.
- Nothing downloads it until a HEIC or HEIF photo is saved.
- `public/licenses/heic-to.txt` carries the notice, the source links, the LGPL and the GPL, and the
  public footer links to it. Upgrading the package updates that file in the same change.
- The `csp` build runs without `eval` or WebAssembly, in a worker made from a `blob:` URL. The app
  sends no Content-Security-Policy, so none changes here. One introduced later must allow
  `worker-src blob:` for this converter.

## Considered

- **Server-side conversion.** The original, with its location data, would have to leave the device,
  and the decoder would run inside the Worker's memory limit.
- **Relying on the browser.** Safari draws HEIC; other browsers do not.
