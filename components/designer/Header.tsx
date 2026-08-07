"use client";

import { Wand2 } from "lucide-react";
import { Toolbar } from "@/components/designer/Toolbar";

export function Header() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-5">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
          <Wand2 className="h-4 w-4" />
        </div>
        <span className="text-sm font-semibold text-gray-800">
          Visual Page Designer
        </span>
      </div>
      <Toolbar />
    </header>
  );
}
