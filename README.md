# couchmode.app

Public marketing website for **CouchMode**: <https://couchmode.app>.

CouchMode is a Windows 11 couch & handheld gaming session utility: it automatically
enters the Windows Xbox full-screen experience when you connect a controller, and
restores your desktop when the controller disconnects. It is built for handhelds like
the ROG Ally and for living-room PCs.

## Status

The public beta is available from [couchmode.app/download](https://couchmode.app/download/).
All current features are free. No account, payment card, trial or paid membership
is required. Patreon memberships and one-time contributions are optional support,
not feature unlocks. Supporter preview delivery is in development and is not
available yet.

The current installer, **0.6.0-rc.16**, is **not Authenticode-signed**. Windows
SmartScreen may show an Unknown publisher warning, and Smart App Control may block
unsigned applications. Check the SHA-256 and file size on the official download
page against your download; a checksum match is not a publisher signature.

CouchMode is a closed-source application. This repository contains only its public
website; public website code and installer downloads do not expose the application's
private source code.

## This repository

This repo contains only the public website (a Vite + TanStack Router app). It does
not contain the desktop application source. Site content lives under `src/`.

### Develop

```bash
bun install
bun run dev
```

Build the static site:

```bash
bun run build
```

## Links

- Website: <https://couchmode.app>
- Support: <mailto:support@couchmode.app>

## Support

[Support development](https://donate.ezerche.com). Contributions are voluntary; they do not purchase or unlock features.
