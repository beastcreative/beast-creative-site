import { ReactNode } from "react";

interface PhoneFrameProps {
  children: ReactNode;
  className?: string;
}

/** A modern phone bezel (rounded body, side buttons, camera island) around a mobile recording. */
export default function PhoneFrame({ children, className = "" }: PhoneFrameProps) {
  return (
    <div className={`relative ${className}`}>
      {/* side buttons */}
      <span aria-hidden="true" className="absolute -left-[3px] top-[18%] h-[7%] w-[3px] rounded-l bg-[#2a2a2a]" />
      <span aria-hidden="true" className="absolute -left-[3px] top-[28%] h-[11%] w-[3px] rounded-l bg-[#2a2a2a]" />
      <span aria-hidden="true" className="absolute -right-[3px] top-[24%] h-[14%] w-[3px] rounded-r bg-[#2a2a2a]" />
      <div
        className="relative rounded-[2.6rem] bg-[#111] p-[9px] ring-1 ring-white/10"
        style={{ boxShadow: "0 24px 48px -12px rgba(0,0,0,0.45), inset 0 0 0 2px #333" }}
      >
        <div className="relative flex flex-col overflow-hidden rounded-[2.05rem] bg-black aspect-[390/890]">
          {/* status bar */}
          <div aria-hidden="true" className="relative flex h-[5.2%] shrink-0 items-center justify-between px-[9%] text-[10px] font-semibold text-white">
            <span>9:41</span>
            <span className="absolute left-1/2 top-1/2 h-[64%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#050505] ring-1 ring-white/5" />
            <span className="flex items-center gap-1">
              <i className="block h-[7px] w-[12px] rounded-[2px] border border-white/80" />
            </span>
          </div>
          <div className="relative flex-1 overflow-hidden">{children}</div>
        </div>
      </div>
    </div>
  );
}
