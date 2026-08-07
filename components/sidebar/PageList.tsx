"use client";

import { useState } from "react";
import { useDesignerStore } from "@/store/useDesignerStore";
import { FileText, Plus, Pencil, Trash2, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageList() {
  const pages = useDesignerStore((s) => s.pages);
  const currentPageId = useDesignerStore((s) => s.currentPageId);
  const setCurrentPage = useDesignerStore((s) => s.setCurrentPage);
  const addPage = useDesignerStore((s) => s.addPage);
  const deletePage = useDesignerStore((s) => s.deletePage);
  const renamePage = useDesignerStore((s) => s.renamePage);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState("");

  const startEdit = (id: string, name: string) => {
    setEditingId(id);
    setDraftName(name);
  };

  const commitEdit = () => {
    if (editingId && draftName.trim()) {
      renamePage(editingId, draftName.trim());
    }
    setEditingId(null);
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between px-1">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-400">
          Pages
        </h3>
        <button
          onClick={() => addPage(`Page ${pages.length + 1}`)}
          className="flex h-6 w-6 items-center justify-center rounded-md text-gray-400 transition hover:bg-blue-50 hover:text-blue-600"
          title="Add page"
          type="button"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-col gap-1">
        {pages.map((page) => (
          <div
            key={page.id}
            className={cn(
              "group flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition cursor-pointer",
              page.id === currentPageId
                ? "bg-blue-50 text-blue-700 font-medium"
                : "text-gray-600 hover:bg-gray-100"
            )}
            onClick={() => editingId !== page.id && setCurrentPage(page.id)}
          >
            <FileText className="h-4 w-4 shrink-0 opacity-70" />

            {editingId === page.id ? (
              <div className="flex flex-1 items-center gap-1">
                <input
                  autoFocus
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitEdit();
                    if (e.key === "Escape") setEditingId(null);
                  }}
                  className="w-full rounded border border-blue-300 px-1.5 py-0.5 text-sm outline-none"
                  onClick={(e) => e.stopPropagation()}
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    commitEdit();
                  }}
                  className="text-green-600"
                  type="button"
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingId(null);
                  }}
                  className="text-gray-400"
                  type="button"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <>
                <span className="flex-1 truncate">{page.name}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startEdit(page.id, page.name);
                  }}
                  className="hidden shrink-0 text-gray-400 hover:text-blue-600 group-hover:block"
                  type="button"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (pages.length > 1) deletePage(page.id);
                  }}
                  className="hidden shrink-0 text-gray-400 hover:text-red-600 group-hover:block"
                  type="button"
                  disabled={pages.length <= 1}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
