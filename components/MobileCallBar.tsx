import { Icon } from "./Icon";
import { mailHref, site, telHref } from "@/lib/site";

/**
 * Sticky call button for small screens. It is hidden by CSS while a form field has focus
 * (see globals.css), and the page reserves matching bottom padding, so it never covers inputs.
 */
export function MobileCallBar() {
  return (
    <div className="mobile-call-bar fixed inset-x-0 bottom-0 z-30 border-t border-orange-200/80 bg-white/95 p-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-2xl backdrop-blur md:hidden">
      <div className="flex items-center gap-2">
        <a
          href={telHref}
          className="btn btn-primary flex-1 !text-sm sm:!text-base font-extrabold shadow-md flex items-center justify-center gap-2"
          aria-label={`Call us on ${site.phoneDisplay}`}
        >
          <Icon name="phone" className="h-5 w-5" />
          <span>Call: {site.phoneDisplay}</span>
        </a>
        <a
          href={mailHref}
          className="btn btn-secondary !px-3.5 flex items-center justify-center border-slate-300"
          aria-label={`Email us at ${site.email}`}
        >
          <Icon name="mail" className="h-5 w-5 text-orange-600" />
        </a>
      </div>
    </div>
  );
}
