import { PageElement } from "@/types";

// Recursively find an element by id
export function findElement(
  elements: PageElement[],
  id: string
): PageElement | null {
  for (const el of elements) {
    if (el.id === id) return el;
    if (el.children) {
      const found = findElement(el.children, id);
      if (found) return found;
    }
    if (el.columns) {
      for (const col of el.columns) {
        const found = findElement(col, id);
        if (found) return found;
      }
    }
  }
  return null;
}

// Recursively update an element's props by id
export function updateElementInTree(
  elements: PageElement[],
  id: string,
  props: Record<string, any>
): PageElement[] {
  return elements.map((el) => {
    if (el.id === id) {
      return { ...el, props: { ...el.props, ...props } };
    }
    let next = el;
    if (el.children) {
      next = { ...next, children: updateElementInTree(el.children, id, props) };
    }
    if (el.columns) {
      next = {
        ...next,
        columns: [
          updateElementInTree(el.columns[0], id, props),
          updateElementInTree(el.columns[1], id, props),
        ],
      };
    }
    return next;
  });
}

// Recursively remove an element by id
export function removeElementFromTree(
  elements: PageElement[],
  id: string
): PageElement[] {
  return elements
    .filter((el) => el.id !== id)
    .map((el) => {
      let next = el;
      if (el.children) {
        next = { ...next, children: removeElementFromTree(el.children, id) };
      }
      if (el.columns) {
        next = {
          ...next,
          columns: [
            removeElementFromTree(el.columns[0], id),
            removeElementFromTree(el.columns[1], id),
          ],
        };
      }
      return next;
    });
}

// Insert element into a specific container path. containerId "root" means top level.
export function insertElementInTree(
  elements: PageElement[],
  containerId: string,
  newElement: PageElement,
  index?: number
): PageElement[] {
  if (containerId === "root") {
    const copy = [...elements];
    if (index === undefined || index < 0 || index > copy.length) {
      copy.push(newElement);
    } else {
      copy.splice(index, 0, newElement);
    }
    return copy;
  }

  return elements.map((el) => {
    if (el.id === containerId && el.children) {
      const copy = [...el.children];
      if (index === undefined || index < 0 || index > copy.length) {
        copy.push(newElement);
      } else {
        copy.splice(index, 0, newElement);
      }
      return { ...el, children: copy };
    }
    // column ids formatted as `${el.id}::0` or `${el.id}::1`
    if (el.columns) {
      if (containerId === `${el.id}::0`) {
        const copy = [...el.columns[0]];
        if (index === undefined || index < 0 || index > copy.length) {
          copy.push(newElement);
        } else {
          copy.splice(index, 0, newElement);
        }
        return { ...el, columns: [copy, el.columns[1]] as [PageElement[], PageElement[]] };
      }
      if (containerId === `${el.id}::1`) {
        const copy = [...el.columns[1]];
        if (index === undefined || index < 0 || index > copy.length) {
          copy.push(newElement);
        } else {
          copy.splice(index, 0, newElement);
        }
        return { ...el, columns: [el.columns[0], copy] as [PageElement[], PageElement[]] };
      }
    }
    let next = el;
    if (el.children) {
      next = { ...next, children: insertElementInTree(el.children, containerId, newElement, index) };
    }
    if (el.columns) {
      next = {
        ...next,
        columns: [
          insertElementInTree(el.columns[0], containerId, newElement, index),
          insertElementInTree(el.columns[1], containerId, newElement, index),
        ],
      };
    }
    return next;
  });
}

// Reorder within the same list (root or container/column) by ids
export function reorderInTree(
  elements: PageElement[],
  containerId: string,
  activeId: string,
  overId: string
): PageElement[] {
  const reorderList = (list: PageElement[]): PageElement[] => {
    const oldIndex = list.findIndex((e) => e.id === activeId);
    const newIndex = list.findIndex((e) => e.id === overId);
    if (oldIndex === -1 || newIndex === -1) return list;
    const copy = [...list];
    const [moved] = copy.splice(oldIndex, 1);
    copy.splice(newIndex, 0, moved);
    return copy;
  };

  if (containerId === "root") {
    return reorderList(elements);
  }

  return elements.map((el) => {
    if (el.id === containerId && el.children) {
      return { ...el, children: reorderList(el.children) };
    }
    if (el.columns) {
      if (containerId === `${el.id}::0`) {
        return { ...el, columns: [reorderList(el.columns[0]), el.columns[1]] as [PageElement[], PageElement[]] };
      }
      if (containerId === `${el.id}::1`) {
        return { ...el, columns: [el.columns[0], reorderList(el.columns[1])] as [PageElement[], PageElement[]] };
      }
    }
    let next = el;
    if (el.children) {
      next = { ...next, children: reorderInTree(el.children, containerId, activeId, overId) };
    }
    if (el.columns) {
      next = {
        ...next,
        columns: [
          reorderInTree(el.columns[0], containerId, activeId, overId),
          reorderInTree(el.columns[1], containerId, activeId, overId),
        ],
      };
    }
    return next;
  });
}
