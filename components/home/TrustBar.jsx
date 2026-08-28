import { Truck, ShieldCheck, Headset, Leaf } from "lucide-react";
import Container from "@/components/ui/Container";

const items = [
  { icon: Truck, title: "Reliable Delivery", text: "Canada-Wide" },
  { icon: ShieldCheck, title: "Quality Materials", text: "Built to Last" },
  { icon: Headset, title: "Direct Support", text: "Speak With Our Team" },
  { icon: Leaf, title: "Proudly Canadian", text: "Canadian Business" },
];

export default function TrustBar() {
  return (
    <section className="bg-royal py-10">
      <Container className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((item) => (
          <div key={item.title} className="flex items-center gap-3">
            <item.icon size={26} className="text-white shrink-0" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-bold text-white">{item.title}</span>
              <span className="text-xs text-white/70">{item.text}</span>
            </span>
          </div>
        ))}
      </Container>
    </section>
  );
}
