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

## Netlify

This repository is ready for Netlify Git continuous deployment.

- Build command: `npm run build`
- Publish directory: `dist`
- Settings live in `netlify.toml`

The project inquiry form uses Netlify Forms (`h2-bulldozing-inquiry`). After the first deploy, enable **Forms → Enable form detection** in the Netlify UI if it is not already on, then redeploy so submissions are accepted.

A static skeleton lives at `public/__forms.html` so Netlify can register every field from the React-rendered form.

## Contact

- Phone: (573) 691-9187
- Service area: Laclede County, Richland, Lebanon, and surrounding Central Missouri areas
