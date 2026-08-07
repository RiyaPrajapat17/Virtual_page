export function TextElement({ props }: { props: any }) {
  return (
    <p
      style={{
        fontSize: props.fontSize,
        fontWeight: props.fontWeight,
        color: props.color,
        textAlign: props.align,
      }}
    >
      {props.content}
    </p>
  );
}
