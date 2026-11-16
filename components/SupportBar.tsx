import { Icon } from "./Icon";
import { mailHref, site, telHref } from "@/lib/site";

/** High-visibility top bar highlighting live phone & email assistance */
export function SupportBar() {
  return (
    <div className="border-b border-orange-200/70 bg-gradient-to-r from-orange-50 via-amber-50/60 to-orange-50 text-xs sm:text-sm text-slate-700">
      <div className="container-page flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-1.5 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="font-bold text-navy-950">Live Phone Assistance Available</span>
          <span className="hidden lg:inline text-slate-500">· Independent Satellite Radio Support</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={telHref}
            className="inline-flex items-center gap-1.5 font-extrabold text-navy-950 hover:text-orange-600 transition-colors bg-white px-3 py-1 rounded-full border border-orange-200 shadow-xs"
          >
            <Icon name="phone" className="h-3.5 w-3.5 text-orange-600" />
            <span>Call: {site.phoneDisplay}</span>
            <span className="text-[10px] uppercase font-bold text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded-full">
              Toll-Free
            </span>
          </a>

          <a
            href={mailHref}
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-orange-600 transition-colors"
          >
            <Icon name="mail" className="h-3.5 w-3.5 text-orange-600" />
            <span>{site.email}</span>
          </a>

          {site.hours && (
            <span className="hidden xl:inline-flex items-center gap-1.5 text-slate-500 text-xs">
              <Icon name="clock" className="h-3.5 w-3.5 text-slate-400" />
              {site.hours}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
