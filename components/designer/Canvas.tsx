"use client";

import { useDesignerStore } from "@/store/useDesignerStore";
import { DropZone } from "@/components/designer/DropZone";
import { LayoutTemplate } from "lucide-react";

export function Canvas() {
  const page = useDesignerStore((s) =>
    s.pages.find((p) => p.id === s.currentPageId)
  );
  const selectElement = useDesignerStore((s) => s.selectElement);

  if (!page) {
    return (
      <div className="flex h-full flex-1 items-center justify-center text-gray-400">
        No page selected
      </div>
    );
  }

  return (
    <div
      className="flex h-full flex-1 flex-col overflow-y-auto bg-gray-100 px-8 py-8"
      onClick={() => selectElement(null)}
    >
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-4 flex items-center gap-2 text-xs font-medium text-gray-400">
          <LayoutTemplate className="h-3.5 w-3.5" />
          {page.name}
        </div>
        <div className="min-h-[70vh] rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <DropZone
            containerId="root"
            elements={page.elements}
            placeholder="Drag elements from the left sidebar to start building your page"
          />
        </div>
      </div>
    </div>
  );
}
