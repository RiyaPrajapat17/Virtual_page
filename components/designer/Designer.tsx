"use client";

import { useEffect, useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useDesignerStore } from "@/store/useDesignerStore";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { Canvas } from "@/components/designer/Canvas";
import { PropertyPanel } from "@/components/property-panel/PropertyPanel";
import { Header } from "@/components/designer/Header";
import { ElementType, ELEMENT_LABELS } from "@/types";

export function Designer() {
  const hydrate = useDesignerStore((s) => s.hydrate);
  const hydrated = useDesignerStore((s) => s.hydrated);
  const addElement = useDesignerStore((s) => s.addElement);
  const moveElement = useDesignerStore((s) => s.moveElement);

  const [activeLabel, setActiveLabel] = useState<string | null>(null);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 4 },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const data = event.active.data.current as any;
    if (data?.fromPalette) {
      setActiveLabel(ELEMENT_LABELS[data.elementType as ElementType]);
    } else {
      setActiveLabel("Move");
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveLabel(null);
    const { active, over } = event;
    if (!over) return;

    const activeData = active.data.current as any;
    const overData = over.data.current as any;

    // Determine the target container id: either the droppable container itself,
    // or the container of the sortable item being hovered over.
    const targetContainerId: string =
      overData?.containerId ?? (over.id as string);

    if (activeData?.fromPalette) {
      // New element dropped from the palette
      addElement(activeData.elementType as ElementType, targetContainerId);
      return;
    }

    if (activeData?.isElement) {
      const activeContainerId = activeData.containerId as string;
      // Only support reordering within the same list for this MVP
      if (activeContainerId === targetContainerId && active.id !== over.id) {
        moveElement(targetContainerId, active.id as string, over.id as string);
      }
    }
  };

  if (!hydrated) {
    return (
      <div className="flex h-screen items-center justify-center text-sm text-gray-400">
        Loading designer…
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex h-screen flex-col bg-gray-100">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <Canvas />
          <PropertyPanel />
        </div>
      </div>
      <DragOverlay>
        {activeLabel ? (
          <div className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white shadow-lg">
            {activeLabel}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
