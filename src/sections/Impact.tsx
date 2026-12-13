import { SectionHeading } from "@/components/SectionHeading";
import data from "@/data/portfolio.json";

export function Impact() {
    const { impact } = data;

    const gridCols = impact.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";

    return (
        <section id="impact" className="mb-16 md:mb-24 lg:scroll-mt-24" aria-label="Engineering Impact">
            <SectionHeading label="Engineering Impact" />

            <div className={`grid grid-cols-1 ${gridCols} gap-3 sm:gap-4`}>
                {impact.map((metric) => (
                    <div
                        key={metric.label}
                        className="rounded-lg border border-border bg-card/50 p-4 sm:p-5"
                    >
                        <p className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-primary">
                            {metric.value}
                        </p>
                        <p className="mt-1.5 text-sm text-muted-foreground leading-snug">
                            {metric.label}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
