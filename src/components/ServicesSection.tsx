import { CardDeal, type DealCard } from "./ui/card-deal";

/*
 * Services, dealt in on scroll (CardDeal). Faces stay dark to match the site;
 * while a card flies it fills with the tint light and its text flips to the
 * tint ink, then drains back to the plain dark face as the next card lands.
 */
const SERVICES = [
  {
    title: "Secure AI Systems",
    line: "Detection models that run locally and explain their verdicts.",
  },
  {
    title: "Privacy-First Desktop Tools",
    line: "Windows apps that scan, clean up, and never phone home.",
  },
  {
    title: "Full-Stack Web Apps",
    line: "React, TypeScript and APIs — designed, built and shipped end to end.",
  },
  {
    title: "Cybersecurity Pipelines",
    line: "Threat intel, YARA rules and automation for the repetitive parts.",
  },
];

const CARDS: DealCard[] = SERVICES.map((service, i) => ({
  label: `${service.title}: ${service.line}`,
  content: (
    // The card is the container and the padding sits inside, so cqw measures the whole card.
    // Coloured through the --deal-* variables, so the copy filled with the light gets white type on blue.
    <div className="h-full w-full bg-[var(--deal-bg,#0b0b10)] text-[var(--deal-ink,#f4f4f6)] [container-type:size]">
      <div className="flex h-full flex-col justify-between p-[6cqw]">
        <span className="text-[3.4cqw] font-medium tracking-[0.18em] text-[var(--deal-mute,rgba(244,244,246,0.55))]">
          {String(i + 1).padStart(2, "0")}
        </span>
        <div>
          <span className="block max-w-[90%] text-[7.2cqw] leading-[1.04] font-semibold tracking-[-0.03em]">
            {service.title}
          </span>
          <span className="mt-[2.4cqw] block max-w-[68%] text-[3.6cqw] leading-[1.35] text-[var(--deal-mute,rgba(244,244,246,0.55))]">
            {service.line}
          </span>
        </div>
      </div>
    </div>
  ),
}));

export default function ServicesSection() {
  return (
    <div id="services" className="w-full" aria-label="What I build">
      <CardDeal cards={CARDS} tint="#0a45ff" tintInk="#ffffff" curl={100}>
        {/* A night band: a blue bloom rises from below as the cards land, and the foot fades back to the page. */}
        <div className="absolute inset-0 bg-[#010103]" />
        <div
          className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
          style={{
            opacity: "calc(0.08 + var(--form) * 0.92)",
            translate: "0 calc((1 - var(--form)) * 18svh)",
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#dfe7ff_0%,#7d9bff_16%,#2f63ff_32%,#0a45ff_46%,#0a2a9e_64%,#071547_82%,transparent_96%)]" />
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,rgba(1,1,3,0)_0%,rgba(1,1,3,0.35)_45%,rgba(1,1,3,0.8)_78%,#010103_100%)]"
          style={{ opacity: "clamp(0, (var(--form) - 0.6) * 2.5, 1)" }}
        />
        {/* The hero line: lifts, blurs and fades as the first card starts to come up. */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[6svh] text-center">
          <h2
            className="text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-white"
            style={{
              opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
              translate: "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)",
              filter: "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))",
            }}
          >
            <span className="block">What I Build.</span>
            <span className="block text-white/55">Scroll to Deal the Hand.</span>
          </h2>
        </div>
      </CardDeal>
    </div>
  );
}
