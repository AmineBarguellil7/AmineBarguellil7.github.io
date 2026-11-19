import { Check, Languages } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

type LanguageItem = { name: string; nativeName: string; lang: string; dir: string; level: string };

export function LanguagesSection({ items }: { items: readonly LanguageItem[] }) {
  return (
    <section id="languages" className="section-shell section-space">
      <Reveal>
        <SectionHeading
          eyebrow="LANGUAGES"
          title="Working in three languages"
          description="Comfortable working with teams and clients in Arabic, French, and English, on site or remote"
        />
      </Reveal>

      <ul className="languages-grid">
        {items.map((item, index) => (
          <li key={item.name} className="grid">
            <Reveal delay={index * 0.08} variant="zoom" className="grid">
              <article className="language-card group">
                <div className="language-card-top">
                  <Languages className="size-5 text-primary transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" aria-hidden="true" />
                  <span>LANG—0{index + 1}</span>
                </div>
                <span className="language-code" aria-hidden="true">{item.lang}</span>
                <h3 className="language-name">{item.name}</h3>
                {item.nativeName !== item.name ? (
                  <p className="language-native" lang={item.lang} dir={item.dir}>{item.nativeName}</p>
                ) : null}
                <p className="language-level"><Check className="size-3 shrink-0" aria-hidden="true" />{item.level}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
