import { Heart } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faLinkedinIn,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

import {
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

const socialLinks = [
  { icon: faLinkedinIn, href: "http://linkedin.com/in/adalyn-mae-t-b-5a075023b", label: "LinkedIn" },
  { icon: faWhatsapp, href: "https://Wa.me+639169477122", label: "WhatsApp" },
  { icon: faEnvelope, href: "mailto:adalynbeo@gmail.com", label: "Gmail" },
];

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#certifications", label: "Certifications" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#about" className="flex items-center gap-3">
                    <img src="/ada-logo.png" alt="Logo" className="h-12 w-auto"/> 
            </a>
            <p className="text-sm text-muted-foreground mt-2">
              © {currentYear} Adalyn Mae Beo. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
              >
                <FontAwesomeIcon icon={social.icon}  className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};