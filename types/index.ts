export type ElementType =
  | "text"
  | "heading"
  | "button"
  | "image"
  | "divider"
  | "spacer"
  | "container"
  | "section"
  | "twoColumn";

export interface TextProps {
  content: string;
  fontSize: number;
  fontWeight: string;
  color: string;
  align: "left" | "center" | "right";
}

export interface HeadingProps {
  content: string;
  level: "h1" | "h2" | "h3";
  fontSize: number;
  fontWeight: string;
  color: string;
  align: "left" | "center" | "right";
}

export interface ButtonProps {
  text: string;
  backgroundColor: string;
  textColor: string;
  borderRadius: number;
  padding: number;
  align: "left" | "center" | "right";
}

export interface ImageProps {
  src: string;
  width: number;
  height: number;
  borderRadius: number;
  alt: string;
}

export interface DividerProps {
  color: string;
  thickness: number;
}

export interface SpacerProps {
  height: number;
}

export interface ContainerProps {
  padding: number;
  margin: number;
  backgroundColor: string;
}

export interface SectionProps {
  padding: number;
  margin: number;
  backgroundColor: string;
}

export interface TwoColumnProps {
  padding: number;
  margin: number;
  backgroundColor: string;
  gap: number;
}

export type ElementProps =
  | TextProps
  | HeadingProps
  | ButtonProps
  | ImageProps
  | DividerProps
  | SpacerProps
  | ContainerProps
  | SectionProps
  | TwoColumnProps;

export interface PageElement {
  id: string;
  type: ElementType;
  props: Record<string, any>;
  // for container-like elements: children ids nested directly
  children?: PageElement[];
  // for two-column: children split into two columns
  columns?: [PageElement[], PageElement[]];
}

export interface Page {
  id: string;
  name: string;
  elements: PageElement[];
}

export const DEFAULT_PROPS: Record<ElementType, Record<string, any>> = {
  text: {
    content: "This is a text block. Click to edit.",
    fontSize: 16,
    fontWeight: "normal",
    color: "#374151",
    align: "left",
  },
  heading: {
    content: "Heading text",
    level: "h2",
    fontSize: 32,
    fontWeight: "bold",
    color: "#111827",
    align: "left",
  },
  button: {
    text: "Click me",
    backgroundColor: "#2563eb",
    textColor: "#ffffff",
    borderRadius: 8,
    padding: 12,
    align: "left",
  },
  image: {
    src: "https://placehold.co/600x300",
    width: 100,
    height: 300,
    borderRadius: 8,
    alt: "Image",
  },
  divider: {
    color: "#e5e7eb",
    thickness: 1,
  },
  spacer: {
    height: 40,
  },
  container: {
    padding: 16,
    margin: 0,
    backgroundColor: "transparent",
  },
  section: {
    padding: 32,
    margin: 0,
    backgroundColor: "#f9fafb",
  },
  twoColumn: {
    padding: 16,
    margin: 0,
    backgroundColor: "transparent",
    gap: 16,
  },
};

export const ELEMENT_LABELS: Record<ElementType, string> = {
  text: "Text",
  heading: "Heading",
  button: "Button",
  image: "Image",
  divider: "Divider",
  spacer: "Spacer",
  container: "Container",
  section: "Section",
  twoColumn: "Two Column",
};
