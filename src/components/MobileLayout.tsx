import type { ReactNode } from "react";
import { PhoneShell } from "./PhoneShell";
import { StatusBar } from "./StatusBar";
import { BottomNav } from "./BottomNav";

interface Props {
  children: ReactNode;
  hideNav?: boolean;
  hideStatus?: boolean;
}

export function MobileLayout({ children, hideNav, hideStatus }: Props) {
  return (
    <PhoneShell>
      <div className="flex flex-col h-[100dvh] max-h-[100dvh] overflow-hidden">
        {!hideStatus && <StatusBar />}
        <div className="flex-1 overflow-y-auto pb-2 scrollbar-hide flex flex-col">{children}</div>
        {!hideNav && <BottomNav />}
      </div>
    </PhoneShell>
  );
}
