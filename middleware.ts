import { updateSession } from "@/lib/supabase/middleware"
import type { NextRequest } from "next/server"

export async function middleware(request: NextRequest) {
  return await updateSession(request)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - robots.txt, sitemap.xml e o arquivo de verificação do Google
     *   (sem isso, o visitante sem login, inclusive o Google, caía em /login)
     * - images - .svg, .png, .jpg, .jpeg, .gif, .webp
     * Feel free to modify this pattern to include more paths.
     */
    "/((?!_next/static|_next/image|favicon.ico|robots\\.txt$|sitemap\\.xml$|google[0-9a-f]+\\.html$|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
