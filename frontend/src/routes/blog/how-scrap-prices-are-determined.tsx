import { createFileRoute, Link } from "@tanstack/react-router";

const url = "https://scrapbuddy.org/blog/how-scrap-prices-are-determined";
export const Route = createFileRoute("/blog/how-scrap-prices-are-determined")({
  head: () => ({
    meta: [
      { title: "How Scrap Prices Are Calculated in Mumbai | Scrap Buddy" },
      { name: "description", content: "Learn how weight, material grade, condition and collection costs affect scrap quotes in Mumbai, with an example and pickup checklist." },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "article" },
      { property: "og:title", content: "How Scrap Prices Are Calculated in Mumbai | Scrap Buddy" },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: Guide,
});

function Guide() {
  const schema = {
    "@context": "https://schema.org", "@type": "Article",
    headline: "How Scrap Prices Are Calculated in Mumbai",
    author: { "@type": "Organization", name: "Scrap Buddy" },
    mainEntityOfPage: url,
  };
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 space-y-6 text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/">Home</Link> / <Link to="/blog">Blog</Link> / Scrap pricing
      </nav>
      <h1 className="text-3xl sm:text-4xl font-extrabold">How Scrap Prices Are Calculated in Mumbai</h1>
      <p>A scrap quote depends on what the material is, its usable weight and condition, and how it can be collected. Ask for the unit and any collection charges before accepting a quote.</p>
      <h2 className="text-2xl font-bold">What affects the rate?</h2>
      <ul className="list-disc pl-6 space-y-3">
        <li><strong>Material and grade.</strong> Clean copper, aluminium and steel are priced differently. Mixed or coated material may need sorting before it can be recycled.</li>
        <li><strong>Weight and quantity.</strong> Paper and metal are often quoted per kilogram. Appliances and furniture may be quoted per item after checking their condition.</li>
        <li><strong>Condition.</strong> Dry, sorted paper is easier to process than wet or contaminated paper. Tell the collector about damage or mixed materials.</li>
        <li><strong>Collection access.</strong> Stairs, loading space, distance and the need for extra labour can affect the cost of a pickup.</li>
        <li><strong>Market demand.</strong> Buyers’ demand for recovered materials changes over time. Confirm the rate when arranging collection.</li>
      </ul>
      <h2 className="text-2xl font-bold">An example of a per-kilogram quote</h2>
      <p>For illustration only, if 20 kg of sorted paper is quoted at ₹10 per kg, the gross amount is ₹200. The final amount depends on the measured weight and any agreed charges. This example is not a current market rate.</p>
      <h2 className="text-2xl font-bold">Before you book a pickup</h2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Separate paper, metal, plastics and electronics where possible.</li>
        <li>Estimate the weight or count the items, and share photos for bulky pieces.</li>
        <li>Tell us the locality, floor, lift access and loading restrictions.</li>
        <li>Confirm the rate, weighing method and any charges with the collector.</li>
      </ol>
      <div className="flex flex-wrap gap-4 font-semibold text-emerald-700 dark:text-emerald-400">
        <Link to="/pricing">View scrap pricing</Link>
        <Link to="/paper-scrap">Paper scrap pickup</Link>
        <Link to="/metal-scrap">Metal scrap pickup</Link>
        <Link to="/request-pickup">Request a pickup</Link>
      </div>
      <nav aria-label="Related services and guides" className="mt-12 space-y-4 rounded-2xl border border-border/70 p-6">
        <h2 className="text-2xl font-bold">Related services and guides</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          <li className="space-y-1">
            <Link to="/plastic-scrap" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">Plastic scrap pickup</Link>
            <p className="text-sm text-muted-foreground">Separate plastic by type where possible and keep it free of food or liquid.</p>
          </li>
          <li className="space-y-1">
            <Link to="/old-appliance-scrap" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">Old appliance scrap</Link>
            <p className="text-sm text-muted-foreground">Tell us the appliance type, condition and whether stairs affect collection.</p>
          </li>
          <li className="space-y-1">
            <Link to="/old-furniture-scrap" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">Old furniture scrap</Link>
            <p className="text-sm text-muted-foreground">Share the size and material of bulky furniture before booking.</p>
          </li>
          <li className="space-y-1">
            <Link to="/scrap-collection" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">Scrap collection for homes and businesses</Link>
            <p className="text-sm text-muted-foreground">Plan a collection around the type and volume of scrap at your site.</p>
          </li>
          <li className="space-y-1">
            <Link to="/blog/how-to-sell-scrap-online-in-mumbai" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">How to sell scrap online in Mumbai</Link>
            <p className="text-sm text-muted-foreground">Prepare your material and learn what to confirm before booking.</p>
          </li>
        </ul>
      </nav>
    </article>
  );
}
