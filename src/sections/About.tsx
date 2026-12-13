import { SectionHeading } from "@/components/SectionHeading";
import data from "@/data/portfolio.json";

export function About() {
    const { about } = data;

    return (
        <section id="about" className="mb-16 md:mb-24 lg:scroll-mt-24" aria-label="About me">
            <SectionHeading label="About" />

            <div className="space-y-3.5 text-muted-foreground justified-prose">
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
