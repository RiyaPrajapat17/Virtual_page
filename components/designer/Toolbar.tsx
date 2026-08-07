"use client";

import { useState } from "react";
import { useDesignerStore } from "@/store/useDesignerStore";
import { Save, Eye, Check } from "lucide-react";
import { PreviewModal } from "@/components/designer/PreviewModal";

export function Toolbar() {
  const saveLayout = useDesignerStore((s) => s.saveLayout);
  const [showPreview, setShowPreview] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const handleSave = () => {
    saveLayout();
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1500);
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <button
          onClick={handleSave}
          type="button"
          className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-600 shadow-sm transition hover:bg-gray-50"
        >
          {justSaved ? (
            <Check className="h-4 w-4 text-green-600" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {justSaved ? "Saved" : "Save"}
        </button>
        <button
          onClick={() => setShowPreview(true)}
          type="button"
          className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
        >
          <Eye className="h-4 w-4" />
          Preview
        </button>
      </div>
      {showPreview && <PreviewModal onClose={() => setShowPreview(false)} />}
    </>
  );
}
