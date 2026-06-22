import { Button } from "@/components/Button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  {
    id: "about",
    href: "#about",
    label: "About",
  },
  {
    id: "certifications",
    href: "#certifications",
    label: "Certifications",
  },
  {
    id: "projects",
    href: "#projects",
    label: "Projects",
  },
  {
    id: "contact",
    href: "#contact",
    label: "Contact",
  },
];


export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");

    useEffect(() => {
        const sections = document.querySelectorAll("section[id]");

        const observer = new IntersectionObserver(
            (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                setActiveSection(entry.target.id);
                }
            });
            },
            {
                rootMargin: "-100px 0px -50% 0px",
                threshold: 0,
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);
    
    return (
        <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-[#24005f] to-[#7530ff] py-5 z-50">
            <nav className="container mx-auto px-6 flex items-center justify-between">
                <a href="#about" className="flex items-center gap-3">
                    <img src="/ada-logo.png" alt="Logo" className="h-12 w-auto"/> 
                    <span className="text-xl md:text-2xl font-extrabold tracking-tight hover:bg-gradient-to-r hover:from-purple-300 hover:to-violet-700 hover:bg-clip-text hover:text-transparent">Adalyn Mae Beo</span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">
                    <div className="glass rounded-full px-2 py-1 flex items-center gap-2">
                        {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={link.href}
                            onClick={() => setActiveSection(link.id)}
                            className={`px-4 py-2 text-sm rounded-full transition-all duration-300
                            ${
                                activeSection === link.id
                                ? "text-foreground bg-primary border border-border font-medium"
                                : "text-muted-foreground hover:text-foreground hover:bg-highlight"
                            }`}
                        >
                            {link.label}
                        </a>
                        ))}
                        <a href="/cv.pdf" target="_blank"> <div className="hidden lg:block">
                            <Button className="btn-nav">Download CV</Button>
                        </div> </a>

                    </div>
                </div>

                {/* mobile menu button */}
                <button className="md:hidden p-2 text-foreground cursor-pointer"  onClick={() => setIsMobileMenuOpen((prev) => !prev)}>
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>


            </nav>

            {/* mobile menu */}
            {isMobileMenuOpen && (<div className="md:hidden glass-strong">
                <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
                    {navLinks.map((link) => (
                    <a
                        key={link.id}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        onClick={() => setActiveSection(link.id)}
                        className={`py-2 text-lg transition-colors
                        ${
                            activeSection === link.id
                            ? "text-foreground font-semibold"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                        {link.label}
                    </a>
                    ))}
                    
                    <Button className="btn-primary">Download CV</Button>
                    
                </div>

            </div>)}


        </header>
    );
};