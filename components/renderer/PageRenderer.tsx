import { Page } from "@/types";
import { ElementRenderer } from "@/components/renderer/ElementRenderer";

export function PageRenderer({ layout }: { layout: Page }) {
  if (!layout || layout.elements.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400 text-sm py-20">
        This page has no content yet.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {layout.elements.map((element) => (
        <ElementRenderer key={element.id} element={element} />
      ))}
    </div>
  );
}
