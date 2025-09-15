npm install -g pnpm

pnpm init


in root:
```bash
pnpm add -w -D @eslint/js @preact/preset-vite  eslint eslint-config-prettier eslint-plugin-react postcss tailwindcss@3.4.10 autoprefixer typescript@5.8.3 typescript-eslint vite

pnpm add -w preact react-router-dom
```

in shared:
```bash
pnpm add -D vite-plugin-dts
pnpm add clsx

```

pnpm install
pnpm build
pnpm dev/preview

or 
pnpm --filter @mircaz/landing-page preview


in case restart or any cache bug :
rm -rf node_modules
rm -rf dist
rm -rf .turbo
rm -rf .vite
rm -rf **/*.tsbuildinfo
pnpm store prune

pnpm install
pnpm -r build
