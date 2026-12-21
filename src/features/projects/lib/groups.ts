// A project's features, in groups: a group with a title is for one side of the product (customers, carriers), one
// without a title stands on its own. They come from the catalogue as a list (messages → project.<id>.groups).
export type FeatureGroup = { title: string; items: string[] };

export function asGroups(value: unknown): FeatureGroup[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (group): group is FeatureGroup =>
      typeof group?.title === "string" && Array.isArray(group?.items) && group.items.every((item: unknown) => typeof item === "string"),
  );
}
