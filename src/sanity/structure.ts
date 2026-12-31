import type { StructureResolver } from "sanity/structure";

// Document types that only ever have one document. They get a fixed sidebar
// entry instead of a list, and are hidden from "create new document" menus.
const SINGLETONS = [
  { type: "homePage", title: "Homepage" },
  { type: "groomingPage", title: "Grooming Page" },
];

export const SINGLETON_TYPES = new Set(SINGLETONS.map(({ type }) => type));

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      ...SINGLETONS.map(({ type, title }) =>
        S.listItem()
          .title(title)
          .id(type)
          .child(S.document().schemaType(type).documentId(type).title(title))
      ),
      S.divider(),
      ...S.documentTypeListItems().filter((item) => !SINGLETON_TYPES.has(item.getId() ?? "")),
    ]);
