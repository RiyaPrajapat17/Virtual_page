"use client";

import { useDraggable } from "@dnd-kit/core";
import { ElementType, ELEMENT_LABELS } from "@/types";
import {
  Type,
  Heading1,
  MousePointerClick,
  ImageIcon,
  Minus,
  MoveVertical,
  Square,
  Rows3,
  Columns2,
} from "lucide-react";

const ELEMENT_ICONS: Record<ElementType, React.ElementType> = {
  text: Type,
  heading: Heading1,
  button: MousePointerClick,
  image: ImageIcon,
  divider: Minus,
  spacer: MoveVertical,
  container: Square,
  section: Rows3,
  twoColumn: Columns2,
};

const ELEMENT_TYPES: ElementType[] = [
  "text",
  "heading",
  "button",
  "image",
  "divider",
  "spacer",
  "container",
  "section",
  "twoColumn",
];

function PaletteItem({ type }: { type: ElementType }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { fromPalette: true, elementType: type },
  });
  const Icon = ELEMENT_ICONS[type];

  return (
    <button
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      type="button"
      className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white p-3 text-xs font-medium text-gray-600 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md active:cursor-grabbing ${
        isDragging ? "opacity-40" : ""
      }`}
    >
      <Icon className="h-5 w-5" strokeWidth={1.75} />
      {ELEMENT_LABELS[type]}
    </button>
  );
}

export function ElementPalette() {
  return (
    <div>
      <h3 className="mb-3 px-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
        Elements
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {ELEMENT_TYPES.map((type) => (
          <PaletteItem key={type} type={type} />
        ))}
      </div>
      <p className="mt-3 px-1 text-[11px] leading-relaxed text-gray-400">
        Drag an element onto the canvas to add it to your page.
      </p>
    </div>
  );
}
