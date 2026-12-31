import { defineArrayMember, defineField, defineType } from "sanity";
import { withCharacterCount } from "../components/CharacterCount";

// Limits are sized to the service card layout: going past them wraps onto extra
// lines and makes neighbouring cards look uneven, so they block publishing.
const MIN_SERVICES = 2;
const MAX_SERVICES = 4;
const MIN_LIST_ITEMS = 3;
const MAX_LIST_ITEMS = 8;
const MAX_LIST_ITEM_LENGTH = 65;
const MIN_IMAGE_WIDTH = 800;

function limitedText(options: {
  name: string;
  title: string;
  max: number;
  description: string;
  type?: "string" | "text";
}) {
  const { name, title, max, description, type = "string" } = options;
  return defineField({
    name,
    title,
    type,
    description,
    ...(type === "text" ? { rows: 4 } : {}),
    components: { input: withCharacterCount(max) },
    validation: (r) => [
      r.required().error(`${title} is required.`),
      r.max(max).error(`Keep this to ${max} characters so the layout stays even.`),
    ],
  });
}

const groomingServiceCard = defineArrayMember({
  name: "groomingServiceCard",
  title: "Service card",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      description: `Landscape photo, at least ${MIN_IMAGE_WIDTH}px wide. After uploading, use the crop icon to place the hotspot on the pet's face.`,
      options: { hotspot: true },
      validation: (r) => [
        r.required().assetRequired().error("Add a photo."),
        r
          .custom((value) => {
            // Asset ids look like image-<hash>-<width>x<height>-<format>
            const size = value?.asset?._ref?.match(/-(\d+)x(\d+)-/);
            if (!size) return true;
            const [width, height] = [Number(size[1]), Number(size[2])];
            if (width < MIN_IMAGE_WIDTH) return `This photo is only ${width}px wide and may look blurry.`;
            if (height > width) return "This is a portrait photo, so its top and bottom will be cropped.";
            return true;
          })
          .warning(),
      ],
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Short description for screen readers, e.g. “Groomer washing a poodle in the bath”.",
        }),
      ],
    }),
    limitedText({
      name: "eyebrow",
      title: "Small text above the title",
      max: 45,
      description: "One short line, e.g. “The full, all-inclusive service”.",
    }),
    limitedText({
      name: "title",
      title: "Service name",
      max: 24,
      description: "1–3 words, e.g. “Regular Groom”.",
    }),
    limitedText({
      name: "description",
      title: "Description",
      type: "text",
      max: 200,
      description: "One or two sentences. Keep it a similar length to the other cards.",
    }),
    limitedText({
      name: "includesHeading",
      title: "List heading",
      max: 40,
      description: "e.g. “Every Bath includes:”",
    }),
    defineField({
      name: "includes",
      title: "What’s included",
      type: "array",
      description: `${MIN_LIST_ITEMS}–${MAX_LIST_ITEMS} short points, up to ${MAX_LIST_ITEM_LENGTH} characters each. Drag to reorder. Cards look best with the same number of points.`,
      of: [
        defineArrayMember({
          type: "string",
          components: { input: withCharacterCount(MAX_LIST_ITEM_LENGTH) },
          validation: (r) => [
            r.required().error("Fill in this point or remove it."),
            r.max(MAX_LIST_ITEM_LENGTH).error(`Keep each point to ${MAX_LIST_ITEM_LENGTH} characters.`),
          ],
        }),
      ],
      validation: (r) => [
        r.required().min(MIN_LIST_ITEMS).error(`Add at least ${MIN_LIST_ITEMS} points.`),
        r.max(MAX_LIST_ITEMS).error(`Use ${MAX_LIST_ITEMS} points at most.`),
        r.unique().error("The same point is listed twice."),
      ],
    }),
    limitedText({
      name: "bestFor",
      title: "Best for",
      max: 70,
      description: "One short sentence, e.g. “Staying clean and tidy between full grooms.”",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "eyebrow", media: "image" },
  },
});

export default defineType({
  name: "groomingPage",
  title: "Grooming Page",
  type: "document",
  fields: [
    limitedText({
      name: "servicesHeading",
      title: "Section heading",
      max: 70,
      description: "Shown above the cards. If you add or remove a service, update any number here (“Two ways…”).",
    }),
    limitedText({
      name: "servicesIntro",
      title: "Section intro",
      type: "text",
      max: 200,
      description: "Shown under the heading. Check for “two services” here too if the number of cards changes.",
    }),
    defineField({
      name: "services",
      title: "Service cards",
      type: "array",
      description: `${MIN_SERVICES}–${MAX_SERVICES} cards. Click a card to edit it, or drag to reorder. The buttons on each card are added automatically.`,
      of: [groomingServiceCard],
      validation: (r) => [
        r.required().min(MIN_SERVICES).error(`Keep at least ${MIN_SERVICES} service cards.`),
        r.max(MAX_SERVICES).error(`Use ${MAX_SERVICES} service cards at most.`),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Grooming Page" }),
  },
});
