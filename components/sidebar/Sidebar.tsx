"use client";

import { useState } from "react";
import { PageList } from "@/components/sidebar/PageList";
import { ElementPalette } from "@/components/sidebar/ElementPalette";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [tab, setTab] = useState<"pages" | "elements">("elements");

  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-gray-200 bg-white">
      <div className="flex gap-1 border-b border-gray-100 p-2">
        <button
          onClick={() => setTab("elements")}
          type="button"
          className={cn(
            "flex-1 rounded-lg px-3 py-1.5 text-sm font-medium transition",
            tab === "elements"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-gray-500 hover:bg-gray-100"
          )}
        >
          Elements
        </button>
        <button
          onClick={() => setTab("pages")}
          type="button"
          className={cn(
            "flex-1 rounded-lg px-3 py-1.5 text-sm font-medium transition",
            tab === "pages"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-gray-500 hover:bg-gray-100"
          )}
        >
          Pages
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        {tab === "elements" ? <ElementPalette /> : <PageList />}
      </div>
    </aside>
  );
}
