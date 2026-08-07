"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { PageElement } from "@/types";
import { useDesignerStore } from "@/store/useDesignerStore";
import { cn } from "@/lib/utils";
import { GripVertical, Trash2 } from "lucide-react";
import { TextElement } from "@/components/elements/TextElement";
import { HeadingElement } from "@/components/elements/HeadingElement";
import { ButtonElement } from "@/components/elements/ButtonElement";
import { ImageElement } from "@/components/elements/ImageElement";
import { DividerElement } from "@/components/elements/DividerElement";
import { SpacerElement } from "@/components/elements/SpacerElement";
import { ContainerElement } from "@/components/elements/ContainerElement";
import { SectionElement } from "@/components/elements/SectionElement";
import { TwoColumnElement } from "@/components/elements/TwoColumnElement";
import { DropZone } from "@/components/designer/DropZone";
import { ELEMENT_LABELS } from "@/types";

export function ElementWrapper({
  element,
  containerId,
}: {
  element: PageElement;
  containerId: string;
}) {
  const selectedElementId = useDesignerStore((s) => s.selectedElementId);
  const selectElement = useDesignerStore((s) => s.selectElement);
  const deleteElement = useDesignerStore((s) => s.deleteElement);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: element.id, data: { containerId, isElement: true } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const isSelected = selectedElementId === element.id;

  let content: React.ReactNode = null;
  switch (element.type) {
    case "text":
      content = <TextElement props={element.props} />;
      break;
    case "heading":
      content = <HeadingElement props={element.props} />;
      break;
    case "button":
      content = <ButtonElement props={element.props} />;
      break;
    case "image":
      content = <ImageElement props={element.props} />;
      break;
    case "divider":
      content = <DividerElement props={element.props} />;
      break;
    case "spacer":
      content = <SpacerElement props={element.props} />;
      break;
    case "container":
      content = (
        <ContainerElement props={element.props}>
          <DropZone
            containerId={element.id}
            elements={element.children ?? []}
            placeholder="Drop inside container"
            minimal
          />
        </ContainerElement>
      );
      break;
    case "section":
      content = (
        <SectionElement props={element.props}>
          <DropZone
            containerId={element.id}
            elements={element.children ?? []}
            placeholder="Drop inside section"
            minimal
          />
        </SectionElement>
      );
      break;
    case "twoColumn":
      content = (
        <TwoColumnElement
          props={element.props}
          leftChildren={
            <DropZone
              containerId={`${element.id}::0`}
              elements={element.columns?.[0] ?? []}
              placeholder="Column 1"
              minimal
            />
          }
          rightChildren={
            <DropZone
              containerId={`${element.id}::1`}
              elements={element.columns?.[1] ?? []}
              placeholder="Column 2"
              minimal
            />
          }
        />
      );
      break;
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={(e) => {
        e.stopPropagation();
        selectElement(element.id);
      }}
      className={cn(
        "group relative rounded-lg border-2 border-transparent transition",
        isSelected ? "border-blue-500" : "hover:border-blue-200",
        isDragging && "opacity-50"
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute -top-3 left-2 z-10 flex items-center gap-1 rounded-md bg-blue-600 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity",
          isSelected && "opacity-100",
          "group-hover:opacity-100"
        )}
      >
        {ELEMENT_LABELS[element.type]}
      </div>

      <div className="pointer-events-none absolute -top-3 right-2 z-10 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          {...attributes}
          {...listeners}
          type="button"
          className="pointer-events-auto flex h-5 w-5 cursor-grab items-center justify-center rounded bg-gray-700 text-white active:cursor-grabbing"
          onClick={(e) => e.stopPropagation()}
          title="Drag to reorder"
        >
          <GripVertical className="h-3 w-3" />
        </button>
        <button
          type="button"
          className="pointer-events-auto flex h-5 w-5 items-center justify-center rounded bg-red-500 text-white hover:bg-red-600"
          onClick={(e) => {
            e.stopPropagation();
            deleteElement(element.id);
          }}
          title="Delete"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>

      <div className="p-2">{content}</div>
    </div>
  );
}
