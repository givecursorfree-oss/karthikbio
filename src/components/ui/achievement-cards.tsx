import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, type LucideIcon } from "lucide-react";

/*
 * Achievement Cards — pattern after 21st.dev community component
 * "@ravikatiyar162/achievement-cards" (Cards): a brand-coloured icon, a
 * small grey label and a bold name per card, staggered in with
 * framer-motion. Dependencies are the same two the original lists —
 * lucide-react + framer-motion — so it drops straight into this codebase.
 * Adapted here for certification credentials on the site's dark theme,
 * with an issuer verify link on every card.
 */

export type AchievementCardItem = {
  id: string;
  issuer: string;
  label: string;
  detail: string;
  /** Longer text shown in the detail dialog. */
  about: string;
  /** Issuer brand colour for the icon chip. */
  color: string;
  verifyUrl: string;
  verifyLabel: string;
  icon: LucideIcon;
};

const APPEAR = [0.3, 0, 0.2, 1] as const;

export function AchievementCards({
  items,
  onSelect,
}: {
  items: AchievementCardItem[];
  /** Tapping a card opens its detail dialog. */
  onSelect?: (item: AchievementCardItem, index: number) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <motion.article
            key={item.issuer}
            role={onSelect ? "button" : undefined}
            tabIndex={onSelect ? 0 : undefined}
            aria-haspopup={onSelect ? "dialog" : undefined}
            aria-label={onSelect ? `About the ${item.issuer} certification` : undefined}
            onClick={onSelect ? () => onSelect(item, i) : undefined}
            onKeyDown={
              onSelect
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(item, i);
                    }
                  }
                : undefined
            }
            className={`group flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 transition-[transform,border-color,background-color] duration-500 hover:-translate-y-1 hover:border-white/[0.16] hover:bg-white/[0.045] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 ${onSelect ? "cursor-pointer" : ""}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.56, ease: APPEAR, delay: i * 0.07 }}
          >
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-xl"
              style={{
                color: item.color,
                backgroundColor: `color-mix(in srgb, ${item.color} 16%, transparent)`,
                boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${item.color} 32%, transparent)`,
              }}
            >
              <Icon className="size-5" strokeWidth={1.8} />
            </span>

            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-white/45 uppercase">
                {item.label}
                <BadgeCheck className="size-3.5 text-white/35" aria-hidden="true" />
              </p>
              <h3 className="mt-1 text-[19px] leading-tight font-semibold tracking-[-0.01em] text-white">
                {item.issuer}
              </h3>
              <p className="mt-1 text-[13px] leading-snug text-white/50">{item.detail}</p>
              <a
                href={item.verifyUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-white/70 transition-colors duration-300 hover:text-white"
                aria-label={`${item.verifyLabel}: ${item.issuer} (opens issuer site)`}
              >
                {item.verifyLabel}
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 group-hover:translate-x-px group-hover:-translate-y-px"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

export default AchievementCards;
