import type { StringInputProps } from "sanity";

/** Wraps a string/text input with a live "23 / 50 characters" counter. */
export function withCharacterCount(max: number) {
  return function CharacterCountInput(props: StringInputProps) {
    const length = props.value?.length ?? 0;
    const over = length > max;
    return (
      <div>
        {props.renderDefault(props)}
        <div
          style={{
            marginTop: 6,
            fontSize: 12,
            fontFamily: "sans-serif",
            textAlign: "right",
            color: over ? "#e5484d" : "#8b8fa3",
            fontWeight: over ? 600 : 400,
          }}
        >
          {length} / {max} characters{over ? ` — remove ${length - max}` : ""}
        </div>
      </div>
    );
  };
}
