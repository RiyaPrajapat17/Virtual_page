export function DividerElement({ props }: { props: any }) {
  return (
    <hr
      style={{
        borderColor: props.color,
        borderTopWidth: props.thickness,
      }}
    />
  );
}
