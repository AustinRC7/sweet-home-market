import { createFileRoute } from "@tanstack/react-router";
import { PrizeSpinner } from "@/components/PrizeSpinner";
import { ASSET_ORIGIN, RAFFLE } from "@/lib/store";
import cooler from "@/assets/prize-cooler.png.asset.json";
import fryer from "@/assets/prize-air-fryer.png.asset.json";
import tv from "@/assets/prize-tv.png.asset.json";

const imgs = [cooler, fryer, tv].map((a) => new URL(a.url, ASSET_ORIGIN).href);

export const Route = createFileRoute("/promotions")({
  head: () => ({
    meta: [
      { title: "Promotions: Raffle | Meat City Supermarket" },
      { name: "description", content: "Enter the Meat City Supermarket raffle in Montgomery, AL." },
      { property: "og:title", content: "Raffle | Meat City Supermarket" },
      { property: "og:description", content: "Enter the Meat City raffle for a chance at three prizes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Promotions,
});

function Promotions() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-16 text-center">
      <span className="rounded-full bg-secondary px-4 py-1 text-sm font-medium">✦ Promotions</span>
      <h1 className="mt-6 text-7xl font-extrabold text-accent md:text-9xl">Raffle</h1>
      <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
        {RAFFLE.tickets.map((t) => (
          <div key={t.label} className="rotate-[-2deg] rounded-3xl border-2 border-dashed border-accent bg-card p-6 even:rotate-[2deg]">
            <p className="font-display text-5xl font-extrabold">{t.price}</p>
            <p className="mt-1 font-bold text-muted-foreground">{t.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 grid gap-12 md:grid-cols-3">
        {RAFFLE.prizes.map((name, i) => (
          <div key={name}>
            <PrizeSpinner src={imgs[i] ?? ""} name={name} />
            <h2 className="mt-4 text-2xl font-extrabold">{name}</h2>
          </div>
        ))}
      </div>
      <p className="mt-10 text-sm text-muted-foreground">Drag to twirl · tap to spin · double-tap to pop</p>
    </div>
  );
}
