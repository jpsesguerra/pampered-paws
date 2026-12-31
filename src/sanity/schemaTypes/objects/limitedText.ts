import { defineField, type StringRule, type ValidationContext } from "sanity";
import { withCharacterCount } from "../../components/CharacterCount";

type LimitedTextOptions = {
  name: string;
  title: string;
  max: number;
  description: string;
  type?: "string" | "text";
  fieldset?: string;
  /** Extra check that blocks publishing: return true, or the message to show. */
  check?: (value: string, context: ValidationContext) => true | string;
};

/** Required text field with a live counter and a hard limit sized to the page layout. */
export function limitedText({ name, title, max, description, type = "string", fieldset, check }: LimitedTextOptions) {
  return defineField({
    name,
    title,
    type,
    description,
    ...(fieldset ? { fieldset } : {}),
    ...(type === "text" ? { rows: 4 } : {}),
    components: { input: withCharacterCount(max) },
    validation: (r: StringRule) => [
      r.required().error(`${title} is required.`),
      r.max(max).error(`Keep this to ${max} characters so the layout stays even.`),
      ...(check ? [r.custom((value, context) => (value ? check(value, context) : true))] : []),
    ],
  });
}
