import { ReactNode } from "react";

interface BrowserFrameProps {
  url: string;
  children: ReactNode;
  className?: string;
  /** "light" chrome for light sections, "dark" chrome for dark ones. */
  tone?: "light" | "dark";
  /** Optional tab strip rendered above the address bar. */
  tabs?: ReactNode;
}

function Lights() {
  return (
    <span className="flex gap-1.5 shrink-0" aria-hidden="true">
      <i className="block w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
      <i className="block w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
      <i className="block w-2.5 h-2.5 rounded-full bg-[#28c840]" />
    </span>
  );
}

/** A minimal browser window around a screenshot or screen recording. */
export default function BrowserFrame({ url, children, className = "", tone = "light", tabs }: BrowserFrameProps) {
  const dark = tone === "dark";
  return (
    <div
      className={`rounded-xl overflow-hidden border ${dark ? "border-white/10 bg-[#1b1b1b]" : "border-light-border bg-white"} ${className}`}
      style={{ boxShadow: "0px 5px 15px 0px rgba(0,0,0,0.3)" }}
    >
      {tabs && (
        <div className={`flex items-end gap-4 px-3 pt-2 ${dark ? "bg-[#141414]" : "bg-[#e9e9e9]"}`}>
          <span className="pb-2.5"><Lights /></span>
          <div className="flex min-w-0 flex-1 items-end gap-1">{tabs}</div>
        </div>
      )}
      <div className={`flex items-center gap-3 px-3 py-2 border-b ${dark ? "border-white/10" : "border-black/5 bg-[#f4f4f4]"}`}>
        {!tabs && <Lights />}
        <span className={`flex-1 min-w-0 truncate rounded-md px-3 py-0.5 text-center text-[11px] font-mono-brand ${dark ? "bg-white/5 text-gray-400" : "bg-white text-gray-500"}`}>
          {url}
        </span>
        {!tabs && <span className="w-[42px] shrink-0" aria-hidden="true" />}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
