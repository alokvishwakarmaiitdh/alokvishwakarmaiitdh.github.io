import { SectionHeading } from "@/components/SectionHeading";
import data from "@/data/portfolio.json";

export function Research() {
    const { thesis } = data.research;

    return (
        <section id="research" className="mb-16 md:mb-24 lg:scroll-mt-24" aria-label="Research">
            <SectionHeading label="Research" />

            <article className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_3fr] sm:gap-5">
                <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground pt-0.5">
                    M.Tech Thesis
                </p>
                <div className="min-w-0">
                    <h3 className="font-semibold leading-snug">{thesis.title}</h3>
                    <p className="mt-2.5 text-sm text-muted-foreground justified-prose">{thesis.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Focus areas">
                        {thesis.focus.map((f) => (
                            <li key={f} className="rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] text-primary">
                                {f}
                            </li>
                        ))}
                    </ul>
                </div>
            </article>
        </section>
    );
}
