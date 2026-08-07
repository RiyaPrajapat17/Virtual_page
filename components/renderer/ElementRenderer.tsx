import { PageElement } from "@/types";
import { TextElement } from "@/components/elements/TextElement";
import { HeadingElement } from "@/components/elements/HeadingElement";
import { ButtonElement } from "@/components/elements/ButtonElement";
import { ImageElement } from "@/components/elements/ImageElement";
import { DividerElement } from "@/components/elements/DividerElement";
import { SpacerElement } from "@/components/elements/SpacerElement";
import { ContainerElement } from "@/components/elements/ContainerElement";
import { SectionElement } from "@/components/elements/SectionElement";
import { TwoColumnElement } from "@/components/elements/TwoColumnElement";

/**
 * Pure, read-only renderer. Given a PageElement, renders the correct
 * display component and recurses into children/columns. No editing
 * controls are rendered here — this is used for Preview mode and can
 * be reused anywhere the final page output is needed.
 */
export function ElementRenderer({ element }: { element: PageElement }) {
  switch (element.type) {
    case "text":
      return <TextElement props={element.props} />;
    case "heading":
      return <HeadingElement props={element.props} />;
    case "button":
      return <ButtonElement props={element.props} />;
    case "image":
      return <ImageElement props={element.props} />;
    case "divider":
      return <DividerElement props={element.props} />;
    case "spacer":
      return <SpacerElement props={element.props} />;
    case "container":
      return (
        <ContainerElement props={element.props}>
          {element.children?.map((child) => (
            <ElementRenderer key={child.id} element={child} />
          ))}
        </ContainerElement>
      );
    case "section":
      return (
        <SectionElement props={element.props}>
          {element.children?.map((child) => (
            <ElementRenderer key={child.id} element={child} />
          ))}
        </SectionElement>
      );
    case "twoColumn":
      return (
        <TwoColumnElement
          props={element.props}
          leftChildren={element.columns?.[0]?.map((child) => (
            <ElementRenderer key={child.id} element={child} />
          ))}
          rightChildren={element.columns?.[1]?.map((child) => (
            <ElementRenderer key={child.id} element={child} />
          ))}
        />
      );
    default:
      return null;
  }
}
