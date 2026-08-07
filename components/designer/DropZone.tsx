"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { PageElement } from "@/types";
import { ElementWrapper } from "@/components/designer/ElementWrapper";
import { cn } from "@/lib/utils";

interface DropZoneProps {
  containerId: string;
  elements: PageElement[];
  placeholder?: string;
  className?: string;
  minimal?: boolean;
}

export function DropZone({
  containerId,
  elements,
  placeholder = "Drag elements here",
  className,
  minimal = false,
}: DropZoneProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: containerId,
    data: { containerId },
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex flex-col gap-3 rounded-lg transition-colors",
        isOver && "bg-blue-50/70 ring-2 ring-blue-300 ring-inset",
        minimal ? "min-h-[50px] p-1" : "min-h-[120px] p-2",
        className
      )}
    >
      <SortableContext items={elements.map((e) => e.id)} strategy={verticalListSortingStrategy}>
        {elements.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-lg border-2 border-dashed border-gray-200 py-6 text-xs text-gray-400">
            {placeholder}
          </div>
        ) : (
          elements.map((el) => (
            <ElementWrapper key={el.id} element={el} containerId={containerId} />
          ))
        )}
      </SortableContext>
    </div>
  );
}
