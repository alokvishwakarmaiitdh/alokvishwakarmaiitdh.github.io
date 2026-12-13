import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { XIcon } from "@/components/XIcon";
import { Mail, Github, Linkedin } from "lucide-react";
import data from "@/data/portfolio.json";

export function Contact() {
    const { contact, hero } = data;

    const composeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}`;
    const links = [
        { href: contact.github, icon: Github, label: "GitHub" },
        { href: contact.linkedin, icon: Linkedin, label: "LinkedIn" },
        { href: contact.x, icon: XIcon, label: "X" },
    ];

    return (
        <section id="contact" className="lg:scroll-mt-24" aria-label="Contact">
            <SectionHeading label="Contact" />

            <div className="space-y-4 text-muted-foreground leading-[1.7] max-w-[56ch]">
                {contact.description.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild className="min-h-[40px]">
                    <a
                        href={composeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Say hello to Alok by email (opens in Gmail)"
                    >
                        <Mail className="w-4 h-4" />
                        Say hello
                    </a>
                </Button>

                {links.map(({ href, icon: Icon, label }) =>
                    href ? (
                        <Button key={label} asChild variant="outline" className="min-h-[40px]">
                            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                                <Icon className="w-4 h-4" />
                                {label}
                            </a>
                        </Button>
                    ) : (
                        <Button
                            key={label}
                            type="button"
                            variant="outline"
                            disabled
                            className="min-h-[40px]"
                            title={`${label} profile link pending`}
                            aria-label={`${label} (link pending)`}
                        >
                            <Icon className="w-4 h-4" />
                            {label}
                        </Button>
                    )
                )}
            </div>

            <footer className="mt-24 pb-16 lg:pb-0 text-xs text-muted-foreground">
                © {new Date().getFullYear()} {hero.name}. Built with React, Vite and Tailwind CSS.
            </footer>
        </section>
    );
}
