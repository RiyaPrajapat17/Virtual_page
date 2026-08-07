export function HeadingElement({ props }: { props: any }) {
  const Tag = (props.level || "h2") as keyof JSX.IntrinsicElements;
  return (
    <Tag
      style={{
        fontSize: props.fontSize,
        fontWeight: props.fontWeight,
        color: props.color,
        textAlign: props.align,
      }}
    >
      {props.content}
    </Tag>
  );
}
