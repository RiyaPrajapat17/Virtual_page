import { ReactNode } from "react";

export function ContainerElement({
  props,
  children,
}: {
  props: any;
  children?: ReactNode;
}) {
  return (
    <div
      style={{
        padding: props.padding,
        margin: props.margin,
        backgroundColor: props.backgroundColor,
      }}
      className="border border-dashed border-gray-300 rounded-lg min-h-[60px]"
    >
      {children}
    </div>
  );
}
