import { SectionTitle } from "@/components/atoms";
import { Doodle, DoodleLayer } from "@/components/molecules/Doodles";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";
import { ChevronRight, Quote, Star } from "lucide-react";
import {
  experience,
  type ExperienceItem,
} from "@/data/experience";
import {
  testimonials,
  type Testimonial,
} from "@/data/testimonials";

interface ExperienceTestimonialsSectionProps {
  title?: string;
  subtitle?: string;
  className?: string;
  accentColor?: string;
  experience?: ExperienceItem[];
  testimonials?: Testimonial[];
}

export function ExperienceTestimonialsSection({
  title,
  subtitle,
  className,
  accentColor = "#00C7FF",
  experience: experienceProps = experience,
  testimonials: testimonialsProps = testimonials,
}: ExperienceTestimonialsSectionProps) {
  const { t } = useI18n();

  return (
    <section
      id="experience-testimonials"
      className={cn(
        "relative isolate w-full overflow-hidden bg-[#000A1F] py-16 md:py-32",
        className,
      )}
    >
      <DoodleLayer>
        <Doodle
          src="/static/doodles/projects/pop.svg"
          position="right-[8%] top-[10%]"
          width={80}
          opacity={0.4}
          delay={0.5}
        />
        <Doodle
          src="/static/doodles/projects/squiggle.svg"
          position="left-[5%] bottom-[10%]"
          width={60}
          opacity={0.45}
          delay={1.8}
        />
      </DoodleLayer>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-5 md:gap-16">
        <div data-reveal className="flex flex-col items-start md:text-center gap-4">
          <SectionTitle
            title={title ?? t("experience.title")}
            accentColor={accentColor}
          />
          <p className="max-w-md text-base text-gray-300">
            {subtitle ?? t("experience.subtitle")}
          </p>
        </div>

        <div data-reveal className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Colonne gauche : Parcours */}
          <div className="flex flex-col gap-6">
            <h3 className="font-mono text-sm font-bold tracking-widest uppercase text-[#00C7FF]">
              {t("experience.timeline")}
            </h3>

            <div className="relative pl-8 space-y-8">
              <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-[#192742]" />

              {experienceProps.map((item) => (
                <div key={item.id} className="relative group">
                  <div className="absolute left-2 -top-1">
                    <div className="w-3 h-3 rounded-full border-2 border-[#00C7FF] bg-[#000A1F] group-hover:border-[#fff] transition-colors" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-white">{item.period}</span>
                      <span className="font-mono text-xs text-gray-400">{item.location}</span>
                    </div>
                    <div className="flex items-start gap-2 mb-2">
                      <h4 className="font-bold text-lg text-white group-hover:text-[#00C7FF] transition-colors">{item.role}</h4>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider opacity-80",
                          item.domain === "frontend"
                            ? "bg-[#61DAFB]/10 text-[#61DAFB]"
                            : item.domain === "backend"
                            ? "bg-[#4FC08D]/10 text-[#4FC08D]"
                            : "bg-[#00C7FF]/10 text-[#00C7FF]",
                        )}
                      >
                        {item.domain === "frontend"
                          ? "FRONTEND"
                          : item.domain === "backend"
                          ? "BACKEND"
                          : "DEVOPS"}
                      </span>
                    </div>
                    <p className="font-mono text-sm text-[#00C7FF] mb-2">{item.company}</p>
                    <p className="text-sm text-gray-300 leading-relaxed mb-3">{item.description}</p>

                    <ul className="space-y-2">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2 text-sm text-gray-300">
                          <ChevronRight className="h-3 w-3 shrink-0 mt-0.5 text-[#00C7FF]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Colonne droite : Témoignages */}
          <div className="flex flex-col gap-6">
            <h3 className="font-mono text-sm font-bold tracking-widest uppercase text-[#00C7FF]">
              {t("testimonials.title")}
            </h3>

            <div className="space-y-6">
              {testimonialsProps.map((item) => (
                <div key={item.id} className="rounded-xl border border-[#192742] bg-[#000c24]/40 p-5 transition-all duration-300 hover:border-[#00C7FF]/50 hover:bg-[#000c24]/60">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="flex items-center gap-1 text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className={cn("h-4 w-4", star <= (item.rating ?? 5) ? "fill-yellow-400" : "text-gray-600")} />
                      ))}
                    </div>
                    <Quote className="h-4 w-4 text-[#00C7FF] mt-0.5" />
                  </div>

                  <p className="text-sm text-gray-300 leading-relaxed italic mb-4">"{item.content}"</p>

                  <div className="flex items-center gap-3">
                    {item.avatar ? (
                      <img src={item.avatar} alt={item.name} className="w-10 h-10 rounded-full border border-[#192742]" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[#192742] border border-[#00C7FF]/30 flex items-center justify-center font-mono text-xs font-bold text-[#00C7FF]">{item.name.split(" ").map((n) => n[0]).join("")}</div>
                    )}
                    <div>
                      <span className="font-bold text-sm text-white block">{item.name}</span>
                      <span className="font-mono text-xs text-gray-400 block">{item.role}, {item.company}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
