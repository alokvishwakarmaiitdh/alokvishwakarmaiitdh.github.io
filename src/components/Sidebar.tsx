import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";
import { XIcon } from "@/components/XIcon";
import { Button } from "@/components/ui/button";
import data from "@/data/portfolio.json";

const navItems = [
    { name: "About", id: "about" },
    { name: "Impact", id: "impact" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "projects" },
    { name: "Research", id: "research" },
    { name: "Skills", id: "skills" },
    { name: "Contact", id: "contact" },
];

const socials = [
    { href: data.contact.github, icon: Github, label: "GitHub" },
    { href: data.contact.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: data.contact.x, icon: XIcon, label: "X (Twitter)" },
    { href: `mailto:${data.contact.email}`, icon: Mail, label: "Email" },
];

function useActiveSection() {
    const [active, setActive] = useState(navItems[0].id);

    useEffect(() => {
        const sections = navItems
            .map((item) => document.getElementById(item.id))
            .filter((el): el is HTMLElement => el !== null);

        if (sections.length === 0) return;

        let raf = 0;
        const update = () => {
            raf = 0;
            // Short trailing sections (Contact) never reach the reading line,
            // so once the page bottom is reached the last section wins.
            const atBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            if (atBottom) {
                setActive(sections[sections.length - 1].id);
                return;
            }
            // Otherwise: the last section whose top has passed 35% of the viewport
            const line = window.innerHeight * 0.35;
            let current = sections[0].id;
            for (const section of sections) {
                if (section.getBoundingClientRect().top <= line) current = section.id;
            }
            setActive(current);
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    return active;
}

export function Sidebar() {
    const { hero, about } = data;
    const active = useActiveSection();
    const hasResume = Boolean(hero.resumeUrl);

    return (
        <header className="pt-12 pb-6 sm:pt-16 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-12 [@media(min-height:840px)]:lg:py-16 [@media(min-height:940px)]:lg:py-24">
            <div>
                <img
                    src={about.image}
                    alt={`Portrait of ${hero.name}`}
                    className="w-20 h-20 rounded-full object-cover ring-1 ring-primary/60 ring-offset-2 ring-offset-background mb-5 [@media(max-height:740px)]:lg:hidden"
                />
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
                    <a href="#">{hero.name}</a>
                </h1>
                <h2 className="mt-3 text-lg sm:text-xl font-medium">
                    {hero.title}
                    <span className="text-muted-foreground font-normal"> · {hero.subTitle}</span>
                </h2>
                <p className="mt-4 max-w-sm text-muted-foreground leading-relaxed">
                    {hero.valueStatement}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-mono text-foreground">
                    <span
                        className="h-2 w-2 rounded-full bg-primary"
                        aria-hidden="true"
                    />
                    <span>{hero.availability}</span>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                    {hasResume ? (
                        <Button asChild className="min-h-[40px]">
                            <a href={hero.resumeUrl} download>
                                <Download className="w-4 h-4" />
                                Download Resume
                            </a>
                        </Button>
                    ) : (
                        <Button
                            type="button"
                            disabled
                            title="Resume PDF will be linked once uploaded"
                            aria-label="Download Resume (resume file pending upload)"
                            className="min-h-[40px]"
                        >
                            <Download className="w-4 h-4" />
                            Download Resume
                        </Button>
                    )}

                    <Button asChild variant="outline" className="min-h-[40px]">
                        <a href="#contact">Contact Me</a>
                    </Button>
                </div>

                <nav className="mt-6 flex flex-wrap gap-x-4 gap-y-1 lg:hidden" aria-label="Sections">
                    {navItems.map(({ name, id }) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            className="py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground hover:text-primary transition-colors"
                        >
                            {name}
                        </a>
                    ))}
                </nav>

                <nav className="hidden lg:block mt-7 [@media(min-height:860px)]:mt-10 [@media(min-height:960px)]:mt-12" aria-label="Sections">
                    <ul className="w-max">
                        {navItems.map(({ name, id }) => {
                            const isActive = active === id;
                            return (
                                <li key={id}>
                                    <a href={`#${id}`} className="group flex items-center py-1.5">
                                        <span
                                            className={cn(
                                                "mr-4 h-px transition-all duration-200 motion-reduce:transition-none",
                                                isActive
                                                    ? "w-16 bg-primary"
                                                    : "w-8 bg-muted-foreground/50 group-hover:w-16 group-hover:bg-primary"
                                            )}
                                        />
                                        <span
                                            className={cn(
                                                "font-mono text-xs uppercase tracking-[0.16em] transition-colors",
                                                isActive
                                                    ? "text-foreground"
                                                    : "text-muted-foreground group-hover:text-foreground"
                                            )}
                                        >
                                            {name}
                                        </span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>

            <div className="mt-7 flex shrink-0 items-center gap-2">
                {socials.map(({ href, icon: Icon, label }) =>
                    href ? (
                        <a
                            key={label}
                            href={href}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            aria-label={label}
                            title={label}
                        >
                            <Icon className="w-5 h-5" />
                        </a>
                    ) : (
                        <button
                            key={label}
                            type="button"
                            disabled
                            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground/40 cursor-not-allowed"
                            aria-label={`${label} (link pending)`}
                            title={`${label} profile link pending`}
                        >
                            <Icon className="w-5 h-5" />
                        </button>
                    )
                )}
                <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />
                <div className="inline-flex h-10 w-10 items-center justify-center">
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
