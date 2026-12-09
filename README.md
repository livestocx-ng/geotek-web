# Geotek Web

Just Measure–structured marketing site for Geotek Water. Copy from Klarna / Rockefeller applications; UI shell stays JM-shaped.

## Develop

```bash
npm install
npm run dev -- --hostname 127.0.0.1
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Sitemap

| Route | Purpose |
| --- | --- |
| `/` | Home |
| `/applications/[slug]` | Groundwater exploration, infrastructure monitoring, community governance |
| `/monitoring-systems` | Product hub (5 cards) |
| `/products/[slug]` | Aquifer Intelligence, Sensor Kits, Predictive Maintenance, App, Field Systems |
| `/monitor` | Geotek Monitor cloud |
| `/sensors` | Sensors matrix |
| `/graph-generator` | Dashboards |
| `/case-studies` | Cases index + detail |
| `/our-story` | About |
| `/contact-us` | Get in touch |

Content lives in `content/site.ts`.

## Contact API

The contact form posts to `/api/contact`, which forwards to Geotek infra:

`POST {GEOTEK_API_BASE_URL}/support/contact-us`

Copy `.env.example` to `.env.local` (default: `https://infra-geotek.livestocx.xyz`).
