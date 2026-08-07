import { ReactNode } from "react";

export function SectionElement({
  props,
  children,
}: {
  props: any;
  children?: ReactNode;
}) {
  return (
    <section
      style={{
        padding: props.padding,
        margin: props.margin,
        backgroundColor: props.backgroundColor,
      }}
      className="rounded-lg min-h-[80px] w-full"
    >
      {children}
    </section>
  );
}
