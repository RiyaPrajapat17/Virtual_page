"use client";

import { useDesignerStore } from "@/store/useDesignerStore";
import { PageRenderer } from "@/components/renderer/PageRenderer";
import { X } from "lucide-react";

export function PreviewModal({ onClose }: { onClose: () => void }) {
  const page = useDesignerStore((s) =>
    s.pages.find((p) => p.id === s.currentPageId)
  );

  if (!page) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/40 backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-gray-200 bg-white px-5 py-3 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600">
            Preview
          </span>
          <span className="text-sm font-medium text-gray-700">{page.name}</span>
        </div>
        <button
          onClick={onClose}
          type="button"
          className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
        >
          <X className="h-4 w-4" />
          Close
        </button>
      </div>
      <div className="flex-1 overflow-y-auto bg-gray-100 px-6 py-10">
        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-xl">
          <PageRenderer layout={page} />
        </div>
      </div>
    </div>
  );
}
