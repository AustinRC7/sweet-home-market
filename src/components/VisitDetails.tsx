import { MapPin, Clock, Phone, ArrowUpRight } from "lucide-react";
import { STORE } from "@/lib/store";
import { Button } from "@/components/ui/button";

export function VisitDetails() {
  return (
    <section id="visit" className="mx-auto mt-20 max-w-6xl px-5" aria-labelledby="visit-heading">
      <h2 id="visit-heading" className="text-4xl font-extrabold">Come Say Hi</h2>
      <div className="mt-8 grid gap-8 border-y py-8 md:grid-cols-3">
        <div><MapPin className="text-primary" /><h3 className="mt-3 text-xl font-bold">Address</h3><p className="mt-2 text-muted-foreground">{STORE.street}<br />{STORE.city}</p></div>
        <div><Clock className="text-primary" /><h3 className="mt-3 text-xl font-bold">Hours</h3><p className="mt-2 text-muted-foreground">{STORE.hours}</p></div>
        <div><Phone className="text-primary" /><h3 className="mt-3 text-xl font-bold">Phone</h3><a href={STORE.phoneHref} className="mt-2 inline-block font-bold text-primary">{STORE.phone}</a></div>
      </div>
      <iframe title="Map to Meat City Supermarket" src={STORE.mapEmbed} className="mt-8 h-80 w-full border" loading="lazy" />
      <Button asChild size="lg" className="mt-6"><a href={STORE.mapsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight /></a></Button>
    </section>
  );
}
