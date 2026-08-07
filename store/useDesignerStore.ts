import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import {
  DEFAULT_PROPS,
  ElementType,
  Page,
  PageElement,
} from "@/types";
import {
  findElement,
  insertElementInTree,
  removeElementFromTree,
  reorderInTree,
  updateElementInTree,
} from "@/lib/tree";

const STORAGE_KEY = "page-designer-data";

interface StoredData {
  pages: Page[];
  currentPageId: string | null;
}

function loadFromStorage(): StoredData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredData;
  } catch {
    return null;
  }
}

function persistToStorage(data: StoredData) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
}

function createDefaultPage(name = "Home"): Page {
  return {
    id: uuidv4(),
    name,
    elements: [],
  };
}

function createElement(type: ElementType): PageElement {
  const base: PageElement = {
    id: uuidv4(),
    type,
    props: { ...DEFAULT_PROPS[type] },
  };
  if (type === "container" || type === "section") {
    base.children = [];
  }
  if (type === "twoColumn") {
    base.columns = [[], []];
  }
  return base;
}

interface DesignerState {
  pages: Page[];
  currentPageId: string | null;
  selectedElementId: string | null;
  isPreview: boolean;
  hydrated: boolean;

  hydrate: () => void;
  addPage: (name: string) => void;
  deletePage: (id: string) => void;
  renamePage: (id: string, name: string) => void;
  setCurrentPage: (id: string) => void;

  addElement: (type: ElementType, containerId?: string, index?: number) => void;
  updateElement: (id: string, props: Record<string, any>) => void;
  deleteElement: (id: string) => void;
  moveElement: (containerId: string, activeId: string, overId: string) => void;
  selectElement: (id: string | null) => void;

  saveLayout: () => void;
  loadLayout: () => void;
  setPreview: (v: boolean) => void;

  getCurrentPage: () => Page | null;
}

export const useDesignerStore = create<DesignerState>((set, get) => ({
  pages: [],
  currentPageId: null,
  selectedElementId: null,
  isPreview: false,
  hydrated: false,

  hydrate: () => {
    if (get().hydrated) return;
    const stored = loadFromStorage();
    if (stored && stored.pages.length > 0) {
      set({
        pages: stored.pages,
        currentPageId: stored.currentPageId ?? stored.pages[0].id,
        hydrated: true,
      });
    } else {
      const page = createDefaultPage("Home");
      set({ pages: [page], currentPageId: page.id, hydrated: true });
      persistToStorage({ pages: [page], currentPageId: page.id });
    }
  },

  addPage: (name) => {
    const page = createDefaultPage(name || `Page ${get().pages.length + 1}`);
    const pages = [...get().pages, page];
    set({ pages, currentPageId: page.id, selectedElementId: null });
    persistToStorage({ pages, currentPageId: page.id });
  },

  deletePage: (id) => {
    const pages = get().pages.filter((p) => p.id !== id);
    let currentPageId = get().currentPageId;
    if (currentPageId === id) {
      currentPageId = pages.length > 0 ? pages[0].id : null;
    }
    set({ pages, currentPageId, selectedElementId: null });
    persistToStorage({ pages, currentPageId });
  },

  renamePage: (id, name) => {
    const pages = get().pages.map((p) => (p.id === id ? { ...p, name } : p));
    set({ pages });
    persistToStorage({ pages, currentPageId: get().currentPageId });
  },

  setCurrentPage: (id) => {
    set({ currentPageId: id, selectedElementId: null });
    persistToStorage({ pages: get().pages, currentPageId: id });
  },

  addElement: (type, containerId = "root", index) => {
    const currentPageId = get().currentPageId;
    if (!currentPageId) return;
    const newElement = createElement(type);
    const pages = get().pages.map((p) => {
      if (p.id !== currentPageId) return p;
      return {
        ...p,
        elements: insertElementInTree(p.elements, containerId, newElement, index),
      };
    });
    set({ pages, selectedElementId: newElement.id });
    persistToStorage({ pages, currentPageId });
  },

  updateElement: (id, props) => {
    const currentPageId = get().currentPageId;
    if (!currentPageId) return;
    const pages = get().pages.map((p) => {
      if (p.id !== currentPageId) return p;
      return { ...p, elements: updateElementInTree(p.elements, id, props) };
    });
    set({ pages });
    persistToStorage({ pages, currentPageId });
  },

  deleteElement: (id) => {
    const currentPageId = get().currentPageId;
    if (!currentPageId) return;
    const pages = get().pages.map((p) => {
      if (p.id !== currentPageId) return p;
      return { ...p, elements: removeElementFromTree(p.elements, id) };
    });
    const selectedElementId =
      get().selectedElementId === id ? null : get().selectedElementId;
    set({ pages, selectedElementId });
    persistToStorage({ pages, currentPageId });
  },

  moveElement: (containerId, activeId, overId) => {
    const currentPageId = get().currentPageId;
    if (!currentPageId) return;
    const pages = get().pages.map((p) => {
      if (p.id !== currentPageId) return p;
      return {
        ...p,
        elements: reorderInTree(p.elements, containerId, activeId, overId),
      };
    });
    set({ pages });
    persistToStorage({ pages, currentPageId });
  },

  selectElement: (id) => set({ selectedElementId: id }),

  saveLayout: () => {
    persistToStorage({ pages: get().pages, currentPageId: get().currentPageId });
  },

  loadLayout: () => {
    const stored = loadFromStorage();
    if (stored) {
      set({ pages: stored.pages, currentPageId: stored.currentPageId });
    }
  },

  setPreview: (v) => set({ isPreview: v }),

  getCurrentPage: () => {
    const { pages, currentPageId } = get();
    return pages.find((p) => p.id === currentPageId) ?? null;
  },
}));

export function useSelectedElement(): PageElement | null {
  const selectedElementId = useDesignerStore((s) => s.selectedElementId);
  const pages = useDesignerStore((s) => s.pages);
  const currentPageId = useDesignerStore((s) => s.currentPageId);
  const page = pages.find((p) => p.id === currentPageId);
  if (!page || !selectedElementId) return null;
  return findElement(page.elements, selectedElementId);
}
