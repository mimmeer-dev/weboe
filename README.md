# WebOE

*Web Operation Environment*

Ever needed a way to use SSH in the web? Or do a VS Code remote session with only a Chromebook?

WebOE is what you need. WebOE uses a direct WebSocket connection in order to connect your client to a server, allowing you to:

- Have seamless terminal usage
- Edit code files speedily, no matter how big
- And **so much more**!

## How to use

Your copy of the app should **not** be open to the open internet - as it uses a weak password-based authentication system. Use something like *Tailscale* instead.

The default password is 'password123'.
**DO THIS IMMEDIATELY:** Change the password by editing `~/.weboe/config.yml` (or if in development mode, config.yml in the root next to this readme)'s password key.


*sidenote: this is my first typescript project. it'll be a bit rough*