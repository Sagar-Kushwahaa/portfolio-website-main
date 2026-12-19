# Sagar Prasad Kushwaha’s Portfolio

A React and Vite portfolio covering Sagar’s accounting and inventory work, education, and front-end projects.

[Live portfolio](https://www.sagarprasadkushwaha.com.np/) · [Design system](DESIGN.md)

## Local development

Use pnpm on a supported Node.js 22 or 24 release.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm build` produces the static site in `dist/`. Run `pnpm lint` and `pnpm check:site` after building to check the source and generated output.

The contact form loads EmailJS only on submission. Configure the template recipient in EmailJS. The optional public client settings are `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`. Keep private credentials and recipient addresses outside the frontend.
