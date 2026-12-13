import { SectionHeading } from "@/components/SectionHeading";
import data from "@/data/portfolio.json";

export function About() {
    const { about } = data;

    return (
        <section id="about" className="mb-20 md:mb-28 lg:scroll-mt-24" aria-label="About me">
            <SectionHeading label="About" />

            <div className="space-y-4 text-muted-foreground leading-[1.7]">
                {about.content.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                ))}
            </div>

            <dl className="mt-8 grid gap-3 text-sm">
                {about.facts.map(({ label, value }) => (
                    <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-4">
                        <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground pt-0.5">
                            {label}
                        </dt>
                        <dd className="text-foreground">{value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
