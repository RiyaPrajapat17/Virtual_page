import { ReactNode } from "react";

export function TwoColumnElement({
  props,
  leftChildren,
  rightChildren,
}: {
  props: any;
  leftChildren?: ReactNode;
  rightChildren?: ReactNode;
}) {
  return (
    <div
      style={{
        padding: props.padding,
        margin: props.margin,
        backgroundColor: props.backgroundColor,
        gap: props.gap,
      }}
      className="grid grid-cols-2 rounded-lg min-h-[60px]"
    >
      <div className="border border-dashed border-gray-300 rounded-lg min-h-[60px] p-2">
        {leftChildren}
      </div>
      <div className="border border-dashed border-gray-300 rounded-lg min-h-[60px] p-2">
        {rightChildren}
      </div>
    </div>
  );
}
