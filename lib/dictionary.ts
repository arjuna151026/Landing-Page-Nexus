import "server-only";

// Central registry of loaders — each locale is code-split automatically by Next.js
const dictionaries = {
  id: () => import("@/dictionaries/id.json").then((mod) => mod.default),
  en: () => import("@/dictionaries/en.json").then((mod) => mod.default),
};

export type Locale = keyof typeof dictionaries;
export type Dictionary = Awaited<ReturnType<(typeof dictionaries)["id"]>>;

export const getDictionary = async (locale: string): Promise<Dictionary> => {
  const loader = dictionaries[locale as Locale] ?? dictionaries.id;
  return loader();
};
