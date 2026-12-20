# Custom domain: rein.somainer.com

Status on 2026-12-21: **live**. <https://rein.somainer.com/> serves this repository’s GitHub Pages site, HTTPS is
enforced, and `http://` requests are redirected to `https://`. One step is left for the owner: verifying
`somainer.com` with GitHub, which protects against takeover (see “Still to do” below).

## What is in place

1. **DNS** (Cloudflare, zone `somainer.com`), **DNS only** (grey cloud, not proxied):

   | Type | Name | Target | Proxy status |
   |---|---|---|---|
   | CNAME | `rein` | `somainer.github.io` | DNS only |

   `rein.somainer.com` resolves to GitHub Pages: `185.199.108.153`–`185.199.111.153` and
   `2606:50c0:8000::153`–`2606:50c0:8003::153`. Keep it DNS only: GitHub has to see visitors directly to issue
   and renew the certificate.

2. **Pages custom domain.** The site is deployed by GitHub Actions (`.github/workflows/pages.yml`;
   Settings › Pages › Source: GitHub Actions). The domain was set with:

   ```sh
   gh api -X PUT repos/Somainer/rein-site/pages -f cname=rein.somainer.com
   ```

   There is **no `CNAME` file** in the repository. With an Actions deployment GitHub ignores `CNAME` files; the
   domain lives in the Pages setting (Settings › Pages › Custom domain).

3. **Certificate.** GitHub requested a Let’s Encrypt certificate for `rein.somainer.com` by itself as soon as the
   domain was set; it was approved within about a minute and renews automatically.

4. **HTTPS enforced**, once the certificate was approved:

   ```sh
   gh api -X PUT repos/Somainer/rein-site/pages -F https_enforced=true
   ```

5. **Site config.** `baseUrl` in `site.config.json` is `https://rein.somainer.com`. It drives canonical links,
   `og:url`, the sitemap and the absolute links on the 404 page. Pages link to each other with relative paths, so
   the site also works at its project address.

Check the current state at any time:

```sh
gh api repos/Somainer/rein-site/pages --jq '{cname, https_enforced, cert: .https_certificate.state}'
```

## Still to do: verify somainer.com (owner, about 2 minutes)

Verifying the domain stops anyone else from publishing a Pages site on `somainer.com` or its immediate subdomains,
including `rein.somainer.com`, even if this repository’s Pages setting is ever removed while the DNS record still
points to GitHub. GitHub offers no API or `gh` command for this, so it is done in the web UI:

1. On github.com, signed in as Somainer: profile picture › **Settings** › **Pages** (under “Code, planning, and
   automation”) › **Add a domain**.
2. Enter `somainer.com` › **Add domain**. GitHub shows a TXT record to create:
   name `_github-pages-challenge-Somainer.somainer.com`, value a one-time code.
3. In Cloudflare: `somainer.com` › **DNS** › **Records** › **Add record**:

   | Type | Name | Content | TTL |
   |---|---|---|---|
   | TXT | `_github-pages-challenge-Somainer` | the code GitHub showed | Auto |

   TXT records are always DNS only in Cloudflare; there is no proxy switch for them.
4. Back on GitHub, click **Verify**. If you left the page: Settings › Pages › **⋯** next to the domain ›
   **Continue verifying** › **Verify**. DNS usually updates within minutes; it can take up to 24 hours.
5. Keep the TXT record. GitHub checks it again later, and removing it un-verifies the domain.

To check that the record is visible:

```sh
dig +short TXT _github-pages-challenge-Somainer.somainer.com
```

## Changing or removing the domain later

- **Another subdomain**: add a DNS-only `CNAME <name> → somainer.github.io` in Cloudflare, then
  `gh api -X PUT repos/Somainer/rein-site/pages -f cname=<name>.somainer.com`, set `baseUrl` in `site.config.json`
  to `https://<name>.somainer.com`, push, wait for the certificate (the command under “Check the current state”), then
  `gh api -X PUT repos/Somainer/rein-site/pages -F https_enforced=true`.
- **Remove the custom domain**: `gh api -X PUT repos/Somainer/rein-site/pages -F cname=null`, then delete the
  Cloudflare CNAME record. Don’t leave a CNAME pointing at `somainer.github.io` without a Pages site claiming it,
  unless the domain is verified.
