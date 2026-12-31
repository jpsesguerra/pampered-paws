import { defineField, defineType } from "sanity";
import { limitedText } from "./objects/limitedText";

// Singleton — there is only ever one Homepage document (id "homePage"),
// pinned in the Studio sidebar by sanity.structure.ts.
function heroPhotoField(name: string, title: string, description: string) {
  return defineField({
    name,
    title,
    type: "image",
    fieldset: "heroPhotos",
    description,
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alt text",
        type: "string",
        description: "Short description for screen readers, e.g. “Groomed dachshund in a scarf”.",
      }),
    ],
  });
}

export default defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  fieldsets: [
    {
      name: "banner",
      title: "Banner text",
      description:
        "The text at the top of the homepage. The fonts, colours, paws and yellow underline are applied automatically.",
      options: { columns: 2 },
    },
    {
      name: "heroPhotos",
      title: "Hero photos",
      description:
        "The three photos under the homepage headline. Leave a slot empty to keep the current default photo. Use the crop/hotspot tool to keep the pet's face in frame.",
      options: { columns: 3 },
    },
  ],
  fields: [
    limitedText({
      name: "eyebrowLeft",
      title: "Small text, left",
      max: 12,
      fieldset: "banner",
      description: "Beside the light pink paw. Shown in capitals.",
    }),
    limitedText({
      name: "eyebrowRight",
      title: "Small text, right",
      max: 12,
      fieldset: "banner",
      description: "Beside the dark pink paw. Shown in capitals.",
    }),
    limitedText({
      name: "headingLine1",
      title: "Heading, line 1",
      max: 22,
      fieldset: "banner",
      description: "The largest text on the page. Google reads it too, so say what you do.",
    }),
    limitedText({
      name: "headingLine2",
      title: "Heading, line 2",
      max: 22,
      fieldset: "banner",
      description: "Continues the heading on a second line.",
    }),
    limitedText({
      name: "subtitle",
      title: "Subtitle",
      type: "text",
      max: 80,
      fieldset: "banner",
      description: "One bold sentence under the heading.",
    }),
    limitedText({
      name: "subtitleHighlight",
      title: "Underlined words",
      type: "text",
      max: 60,
      fieldset: "banner",
      description: "The part of the subtitle to underline in yellow. Copy it exactly as written in the subtitle.",
      check: (value, { document }) =>
        String(document?.subtitle ?? "").includes(value) ||
        "These words must match part of the subtitle exactly, including commas and capitals.",
    }),
    limitedText({
      name: "intro",
      title: "Paragraph",
      type: "text",
      max: 230,
      fieldset: "banner",
      description: "Two or three short sentences.",
    }),
    heroPhotoField("heroLeft", "Left photo", "Portrait slot (tall)."),
    heroPhotoField("heroCenter", "Center photo", "Wide slot — landscape photos work best."),
    heroPhotoField("heroRight", "Right photo", "Portrait slot (tall)."),
  ],
  preview: {
    prepare: () => ({ title: "Homepage" }),
  },
});
