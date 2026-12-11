# Cloudflare deployment

Astro builds the site into `dist/`. Cloudflare Workers Static Assets serves
that directory directly. `cloudflare.config.ts` sets the HTML routing and the
staging hostname. The project pins the `cf` CLI and runs it with Node.js. See
the [supported Node.js versions and installation instructions](https://developers.cloudflare.com/cf/get-started/).

## Preview

After `bun install --frozen-lockfile`, use one of these commands with an
authenticated `cf` CLI:

| Command                              | Destination                                                         |
| ------------------------------------ | ------------------------------------------------------------------- |
| `bun run preview:cloudflare:staging` | [astro-preview.bjesuiter.dev](https://astro-preview.bjesuiter.dev/) |
| `bun run preview:cloudflare`         | A Workers Preview named after the current Git branch                |

Both use the personal `bjesuiter` Cloudflare account. If `cf auth whoami`
shows several accounts, select the personal account in the interactive prompt
or set `CLOUDFLARE_ACCOUNT_ID` for the command. The first command deploys to
the dedicated staging Worker and its Cloudflare Custom Domain. Run the second
command from the design branch or worktree. Cloudflare returns a stable preview
URL for that branch and a URL for each deployment. Use
`bun run preview:cloudflare --preview-name <name>` to select an explicit alias,
including on a detached Git checkout. Branch previews publish only to their own
URLs. Both preview types return `X-Robots-Tag: noindex`.

The `astro_preview_https` Single Redirect in the `bjesuiter.dev` zone matches
only HTTP requests to `astro-preview.bjesuiter.dev`. It returns 301 to the
same path over HTTPS and preserves the query string.

Cloudflare redirects slashless page paths and explicit `index.html` URLs to
the directory URL with HTTP 307, preserving the query string. Unknown paths
return 404. The existing browser-language redirects on `/` and `/support/`
use relative URLs and preserve the query and fragment. The legacy CV aliases
keep their existing browser redirects. See
[Static Assets HTML routing](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/).

## Production and rollback

`bjesuiter.dev` is the canonical site and the production Worker's
[Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
From the approved revision, run `bun run test` and then
`bun run build && bun run cf deploy ./dist` in the personal account.
Check the production hostname, HTTPS redirect, and key routes after deploying.

The `bjesuiter_dev_https` Single Redirect matches HTTP requests to the apex,
returns 301 to `concat("https://bjesuiter.dev", http.request.uri.path)` and
preserves the query string.

To roll back to the previous origin, detach the Custom Domain and restore the
DNS-only apex records `A 69.67.170.170` and `AAAA 2602:f70f::1`. Preserve the
apex SPF TXT record.

## Legacy hostnames

`bjesuiter.de` still uses the `mainns` nameservers and Deno Deploy.
`www.bjesuiter.de` presented an expired certificate during verification.
`www.bjesuiter.dev` has no DNS record. If these hostnames should redirect to
`bjesuiter.dev`, provide valid TLS and a path- and query-preserving 301 for
each redirecting host.

To serve those redirects at Cloudflare, `.de` first needs an approved
[nameserver migration](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/)
with a complete DNS inventory and a DNSSEC check. In an active zone, use a
proxied DNS record for each redirecting hostname and a host-scoped
[Single Redirect](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/).
