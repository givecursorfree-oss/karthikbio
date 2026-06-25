import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, X, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { portfolioData } from "@/data/portfolio";

const { personal } = portfolioData;

export interface ProfileCardProps {
  name?: string;
  title?: string;
  description?: string;
  imageUrl?: string;
  location?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  emailUrl?: string;
  className?: string;
  onClose?: () => void;
}

export function ProfileCard(props: ProfileCardProps) {
  const {
    name = personal.name,
    title = personal.title,
    description = personal.bio,
    imageUrl = personal.avatar,
    location = personal.location,
    githubUrl = personal.socialLinks.find((s) => s.platform === "GitHub")?.url,
    linkedinUrl = personal.socialLinks.find((s) => s.platform === "LinkedIn")?.url,
    emailUrl = personal.socialLinks.find((s) => s.platform === "Email")?.url,
    className,
    onClose,
  } = props;

  const socialIcons = [
    { icon: Github, url: githubUrl, label: "GitHub" },
    { icon: Linkedin, url: linkedinUrl, label: "LinkedIn" },
    { icon: Mail, url: emailUrl, label: "Email" },
  ].filter((social) => social.url);

  return (
    <div className={cn("w-full max-w-3xl mx-auto px-2 sm:px-4 relative", className)}>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-10 right-2 sm:-top-4 sm:-right-4 z-50 p-2 rounded-full bg-background border border-border shadow-lg hover:scale-105 transition-transform"
          aria-label="Close profile card"
        >
          <X className="w-4 h-4" />
        </button>
      ) : null}

      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-2xl sm:rounded-3xl border border-border/80 bg-card shadow-[0_24px_80px_rgba(0,0,0,0.12)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-primary via-emerald-400 to-cyan-400" />

        <div className="flex flex-col sm:flex-row">
          <div className="relative w-full sm:w-[220px] md:w-[240px] shrink-0 bg-muted/40 dark:bg-zinc-900/60">
            <div className="relative aspect-[4/5] sm:aspect-auto sm:h-full sm:min-h-[280px]">
              <Image
                src={imageUrl}
                alt={name}
                fill
                sizes="(max-width: 640px) 100vw, 240px"
                className="object-cover object-[center_15%]"
                priority
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-black/10" />
            </div>
          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-6 md:p-7 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-primary mb-2">
                  Portfolio ID
                </p>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground truncate">
                  {name}
                </h2>
                <p className="mt-1 text-sm font-medium text-muted-foreground leading-snug">
                  {title}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Open
              </span>
            </div>

            {location ? (
              <div className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span>{location}</span>
              </div>
            ) : null}

            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-5 sm:line-clamp-6 mb-6">
              {description}
            </p>

            {socialIcons.length > 0 ? (
              <div className="mt-auto flex flex-wrap gap-2.5 pt-4 border-t border-border/60">
                {socialIcons.map(({ icon: Icon, url, label }) => (
                  <Link
                    key={label}
                    href={url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </motion.article>
    </div>
  );
}
