import { createFileRoute } from '@tanstack/react-router'
import { NotFound } from '~/components/NotFound'

// The not-found screen at its own address, only so the build can save it as
// dist/client/404.html (see vite.config.ts). Cloudflare Pages shows that file,
// with a real 404 status, for any address that has no page. While the app is
// running, wrong addresses use the same screen through __root.tsx instead.
//
// That saved file was built for /404, but Cloudflare opens it at whatever
// wrong address was typed. If the app started up at that other address it
// would not match the saved page and crash to a blank screen. So this script,
// which runs before the app starts, quietly switches the address to /404 and
// remembers the real one; NotFound puts the real address back once loaded.
const PRETEND_404 = `(function(){try{if(location.pathname!=='/404'){window.__notFoundUrl=location.pathname+location.search+location.hash;history.replaceState(history.state,'','/404')}}catch(e){}})()`

export const Route = createFileRoute('/404')({
  component: NotFoundPage,
})

function NotFoundPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PRETEND_404 }} />
      <NotFound />
    </>
  )
}
