export function ButtonElement({ props }: { props: any }) {
  return (
    <div style={{ textAlign: props.align }}>
      <button
        style={{
          backgroundColor: props.backgroundColor,
          color: props.textColor,
          borderRadius: props.borderRadius,
          padding: props.padding,
        }}
        className="inline-block font-medium text-sm"
        type="button"
      >
        {props.text}
      </button>
    </div>
  );
}
