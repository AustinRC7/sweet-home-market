import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import storefront from "@/assets/meat-city-storefront.jpg.asset.json";
import { VisitDetails } from "@/components/VisitDetails";
import { Button } from "@/components/ui/button";

// The custom domain does not serve Lovable's asset path; use its working asset origin.
const storefrontUrl = new URL(storefront.url, "https://id-preview--def3fbe6-6747-459f-a9f3-d2827a028867.lovable.app").href;

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Meat City Supermarket | Your Montgomery Neighborhood Grocery" },
    { name: "description", content: "Family-owned and locally run in Montgomery. Shop fresh produce, quality meats, American favorites and international groceries. Visit us daily, 8 AM–8 PM." },
    { property: "og:title", content: "Meat City Supermarket | Your Montgomery Neighborhood Grocery" },
    { property: "og:description", content: "Shop local, save more. Fresh groceries, international foods and Pick 5 for $19.99 at 15 W Fairview Ave." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: storefrontUrl },
    { name: "twitter:image", content: storefrontUrl },
  ] }),
  component: Home,
});

function Home() {
  return <>
    <section className="storefront-hero">
      <img src={storefrontUrl} alt="Meat City Supermarket storefront on Fairview Avenue in Montgomery" fetchPriority="high" />
      <div className="storefront-title mx-auto max-w-6xl px-5">
        <p className="text-sm font-bold">Family owned · Montgomery, Alabama</p>
        <h1 className="mt-3 text-4xl font-extrabold text-accent md:text-6xl">Welcome to<br />Meat City Supermarket!</h1>
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-5 pt-12">
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
        <p>We're a family-owned grocery store, run locally, where everyday American favorites sit next to international foods from around the world. Shop fresh produce, quality meats, dairy and all your grocery essentials. We have something for every family.</p>
        <p className="font-bold text-accent">Don't miss our popular Pick 5 for $19.99 deal, with great picks from our meat, dairy, grocery and produce departments.</p>
        <p>We take pride in great variety, everyday value and friendly hometown service. Shop local, save more and see the difference!</p>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90"><Link to="/meat-cuts">Meat cuts & deals <ArrowRight /></Link></Button>
        <Button asChild size="lg" variant="outline"><Link to="/products">Browse the aisles <ArrowRight /></Link></Button>
      </div>
    </section>
    <VisitDetails />
  </>;
}
