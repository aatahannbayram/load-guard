import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip api routes, Next internals, Payload admin and static files
  matcher: "/((?!api|admin|panel|_next|_vercel|.*\\..*).*)",
};
