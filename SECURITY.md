# Security

## Scope

Glass Cards is a **client-side interface skin**. It renders styles and React components inside the DSH web surface.

- It does not read, modify, or transmit your conversations, sessions, settings, plugin data, or credentials.
- It makes no network requests of its own.
- It stores preferences (theme, palette, accent, rail order, caret switch) in the browser's `localStorage`, under `dsh-islands-ui-plus:*` keys.

The realistic risk surface is therefore narrow: a malicious fork could ship code that abuses the plugin's access to the DOM. Install from this repository or from a published package you trust, and review `client.js` if you are installing a third-party fork.

## Reporting

If you believe you found a security issue, **do not open a public issue**. Report it privately:

- GitHub → Security → "Report a vulnerability" on this repository, or
- Open a minimal issue asking for a private channel, without details.

Please include the version, your DSH version and reproduction steps. Expect an initial reply within a few days.

## Supported versions

The latest released minor version receives fixes. Older versions are not patched.
