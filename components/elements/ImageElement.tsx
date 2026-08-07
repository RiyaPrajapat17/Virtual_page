export function ImageElement({ props }: { props: any }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={props.src}
      alt={props.alt || "Image"}
      style={{
        width: `${props.width}%`,
        height: props.height,
        borderRadius: props.borderRadius,
        objectFit: "cover",
      }}
    />
  );
}
