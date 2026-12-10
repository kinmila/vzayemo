# Vzayemo public preview

Temporary HTTPS: https://chairs-richmond-intl-feel.trycloudflare.com/
Ukrainian direct: https://chairs-richmond-intl-feel.trycloudflare.com/uk.html

User authorized public showing on2026-11-29. Existing static origin: vzayemo-internal-static, read-only dist mount on100.90.56.118:4394 and192.168.1.215:4394. Dedicated connector vzayemo-preview-tunnel, image cloudflare/cloudflared:2026.10.4, host networking, origin http://100.90.56.118:4394, protocol http2, restart unless-stopped. No production connector or DNS edits.

Quick Tunnel URL is temporary and can change after connector recreation/restart; no uptime guarantee. Its process is managed by Docker, not an exec session. To withdraw public access (owner-authorized): docker stop vzayemo-preview-tunnel. Local private static site remains available. Do not restart unrelated services. To retrieve current address: docker logs vzayemo-preview-tunnel 2>&1 | grep -Eo 'https://[a-z0-9-]+\.trycloudflare\.com' .

noindex meta/robots/header retained; not access control. Includes supplied participant video, Zoom link, contact and existing gifting details as in user-approved preview. Zoom admission and mail delivery not tested. Cloudflare Quick Tunnel rewrites email links in HTML and injects its email-decode script; browser decoded mailto must be verified, so raw HTML checksum is not expected to match. Static asset byte integrity can be compared exactly.

Snapshot: backups/public-dist-20261129.tar.gz; pre-deployment source bbfde73. No source/config/backup directories are mounted into web root; only dist is served.

Verification: public HTTPS root+UK200 and noindex headers/meta. Public Playwright390/1440 PASS: Ukrainian browser redirect, EN/UK actual menu switch, labels, video decode, real pronunciation playback, decoded email, no overflow/pageerrors; mobile screenshot inspected. Five assets(style/app/time/video/audio) byte-identical to local dist. Cloudflare prepends managed robots content, but original final User-agent:* Disallow:/ remains; origin robots hash differs by design.

Independent deployment review ACCEPT: public routes/assets200 with correct types, noindex headers; Caddy serves readonly dist only; tunnel mounts none; .env/.git/config/Caddyfile/backups/delivery/package.json probes404. Own browser interaction gates also PASS.

2026-11-29 17:04 update: participation/not-prayer paragraphs swapped across both locales; Kyiv-aware second countdown added before schedule, active15minute session status. Both public localized markup200/noindex verified. New archive backups/public-dist-countdown-20261129.tar.gz. Countdown browser tests pause simulated clock before navigation to avoid network latency crossing the one-second-before-start test boundary.

## Recovery2026-11-29 17:44 CET
Old jade-richard-tokyo-sessions.trycloudflare.com failed530. Origin stayed200, both containers running and no restart before incident. Connector logs: edge connection lost, IPv6 edge2606:4700:a8::5 dial network unreachable; connector later retried IPv4. Restarted ONLY vzayemo-preview-tunnel; new QuickTunnel URL https://dylan-praise-curves-behavioral.trycloudflare.com, registeredIPv4 edge198.41.192.57. No content/config/origin/DNS changes. QuickTunnel links are disposable; permanent named tunnel/domain or managed static host is preferable for lasting sharing.

2026-11-29 18:04: HTTP2 edge connection failed again; origin200. Created separate replacement vzayemo-preview-quic(image2026.10.4, hostnetwork, restart unless-stopped) with --edge-ip-version4 --protocol quic, same static origin. Registered edge198.41.192.47/zrh02. New URL https://alone-substantially-hair-projectors.trycloudflare.com/ . Prior connector retained, no content/production changes. Withdrawal of current public access: docker stop vzayemo-preview-quic (old connector also may reconnect). QUIC change is a recovery attempt, not uptime guarantee.

## Address recovery 2026-12-09
User reported old preview unavailable. Origin remains HTTP200; existing QUIC connector is healthy at https://chairs-richmond-intl-feel.trycloudflare.com/ (root and uk.html HTTPS200). Docker connector recreation on Nov30 changed the QuickTunnel hostname; old alone-substantially-hair-projectors hostname no longer resolves. No restart or content/config/DNS change needed. Current image2026.11.2; current connector remains vzayemo-preview-quic, same origin. Alternate existing HTTP2 connector address is https://animated-rather-outlets-wilson.trycloudflare.com/ (also200). Use QUIC address above as current shared preview.
