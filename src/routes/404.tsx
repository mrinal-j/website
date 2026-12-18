import { createFileRoute } from '@tanstack/react-router'
import { NotFound } from '~/components/NotFound'

// The not-found screen at its own address, only so the build can save it as
// dist/client/404.html (see vite.config.ts). Cloudflare Pages shows that file,
// with a real 404 status, for any address that has no page. While the app is
// running, wrong addresses use the same screen through __root.tsx instead.
export const Route = createFileRoute('/404')({
  component: NotFound,
})
