// "What Google sees": an excerpt of the real Recipe JSON-LD on one Pioneer
// recipe page (pioneerbrand.com/recipe/chicken-and-dumplings-recipe/, as
// published December 2026). Trimmed for length, values unchanged.

const K = ({ children }: { children: string }) => <span className="text-[#8FB4FF]">&quot;{children}&quot;</span>;
const V = ({ children }: { children: string }) => <span className="text-[#F2C55C]">&quot;{children}&quot;</span>;
const D = ({ children }: { children: string }) => <span className="text-gray-500">{children}</span>;

export default function SchemaPeek() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#0E1424] shadow-[0_24px_60px_-20px_rgba(21,58,157,0.45)]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
        <span className="font-mono-brand text-[11px] text-gray-400">application/ld+json</span>
        <span className="font-mono-brand text-[11px] text-gray-500">/recipe/chicken-and-dumplings-recipe/</span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono-brand text-[12px] leading-relaxed text-gray-300 sm:text-[13px]">
        <code>
          {"{\n  "}<K>@type</K>{": "}<V>Recipe</V>{",\n  "}
          <K>name</K>{": "}<V>Chicken and Dumplings Recipe</V>{",\n  "}
          <K>author</K>{": { "}<K>@type</K>{": "}<V>Organization</V>{", "}<K>name</K>{": "}<V>Pioneer</V>{" },\n  "}
          <K>prepTime</K>{": "}<V>PT15M</V>{",\n  "}
          <K>cookTime</K>{": "}<V>PT10M</V>{",\n  "}
          <K>totalTime</K>{": "}<V>PT25M</V>{",\n  "}
          <K>recipeYield</K>{": "}<V>6 servings</V>{",\n  "}
          <K>recipeCategory</K>{": ["}<V>30 Minutes or Less</V>{", "}<V>Main Dishes</V>{"],\n  "}
          <K>recipeIngredient</K>{": ["}<V>1 1/2 cup Mixed Vegetables, frozen</V>{", "}<D>{"... 11 items"}</D>{"],\n  "}
          <K>recipeInstructions</K>{": [\n    { "}<K>@type</K>{": "}<V>HowToStep</V>{", "}<K>text</K>{": "}<V>Prepare Pioneer® Country Gravy per package instructions. Set aside to cool.</V>{" },\n    "}
          <D>{"... 6 steps"}</D>{"\n  ]\n}"}
        </code>
      </pre>
      <figcaption className="border-t border-white/10 px-4 py-2.5 text-[11px] text-gray-500">
        Live on pioneerbrand.com, excerpt. No aggregateRating: we don&apos;t mark up ratings that don&apos;t exist.
      </figcaption>
    </figure>
  );
}
