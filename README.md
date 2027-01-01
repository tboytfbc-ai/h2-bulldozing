# H2 Bulldozing

Production website for **H2 Bulldozing**, a Holt Farms company. Excavation, dirt work, and land improvement in Central Missouri.

## Local development

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The build command is `tsc --noEmit && vite build`. Output is written to `dist`.

## Deploy to Cloudflare Pages

1. Create a Pages project from this repository.
2. Confirm build settings: command `npm run build`, publish directory `dist`.

The project inquiry form posts to `/api/inquiry`. That Pages Function signs the message with `RELAY_SECRET` and sends it to the Google Apps Script relay for `sales@holtfarmsdirect.com`. Set `RELAY_URL` only if you need to override that default relay URL. If `RELAY_SECRET` is missing, the inquiry is not sent.

## Contact

- Phone: (573) 691-9187
- Service area: Laclede County, Richland, Lebanon, and surrounding Central Missouri areas
