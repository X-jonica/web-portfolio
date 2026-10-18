import { type LucideIcon, Code, Database, Server, Terminal } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Affiche l'icône officielle d'une technologie.
 *
 * Le composant cherche d'abord un SVG local dans `/static/skills/{slug}.svg`.
 * Si le fichier est introuvable ou échoue à charger, il affiche un fallback
 * Lucide afin que la section ne soit jamais vide.
 *
 * @param slug Nom du fichier SVG sans extension (ex: `react`, `docker`)
 * @param label Nom de la technologie (alt text)
 * @param color Couleur de marque (appliquée au fallback Lucide)
 * @param className Classes Tailwind supplémentaires
 */
export function SkillLogo({
  slug,
  label,
  color,
  className,
}: {
  slug: string;
  label: string;
  color: string;
  className?: string;
}) {
  const [error, setError] = useState(false);

  // Icônes de fallback par catégorie lorsque le SVG officiel est manquant
  const fallbackIcons: Record<string, LucideIcon> = {
    typescript: Code,
    react: Code,
    nextjs: Code,
    nestjs: Code,
    nodejs: Server,
    python: Code,
    postgres: Database,
    mysql: Database,
    tailwind: Code,
    vite: Code,
    docker: Server,
    kubernetes: Server,
    git: Terminal,
    linux: Terminal,
    bash: Terminal,
    husky: Terminal,
    gitops: Terminal,
    dockercompose: Server,
    gitlabci: Terminal,
    keycloak: Server,
    ansible: Terminal,
    jenkins: Terminal,
    githubactions: Terminal,
    tanstackquery: Code,
    postgresql: Database,
    javascript: Code,
    tailwindcss: Code,
  };

  const FallbackIcon = fallbackIcons[slug.toLowerCase()] || Code;

  return (
    <div className={cn("relative flex items-center justify-center shrink-0", className)}>
      {/* Tentative de chargement du SVG officiel local */}
      {!error && (
        <img
          src={`/static/skills/${slug.toLowerCase()}.svg`}
          alt={label}
          width={32}
          height={32}
          className="w-9 h-9 md:w-10 md:h-10 object-contain drop-shadow"
          onError={() => setError(true)}
        />
      )}

      {/* Fallback : icône Lucide si le SVG officiel est manquant ou échoue */}
      {error && (
        <FallbackIcon
          className={cn(
            "w-9 h-9 md:w-10 md:h-10 shrink-0",
            "bg-white/5 rounded-full border border-white/10",
            "text-current",
          )}
          style={{ color }}
        />
      )}
    </div>
  );
}
