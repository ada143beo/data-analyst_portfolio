import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from "@/components/Button";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { ListCheck, ShieldCheck,
  Download, Handshake
} from "lucide-react";

import {
  faLinkedinIn,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

import {
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

const socialLinks = [
  {
    icon: faLinkedinIn,
    href: "http://linkedin.com/in/adalyn-mae-t-b-5a075023b",
  },
  {
    icon: faWhatsapp,
    href: "https://Wa.me+639169477122",
  },
  {
    icon: faEnvelope,
    href: "mailto:adalynbeo@gmail.com",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Get to{" "}
            <span className="font-serif italic font-normal text-white">
              Know Me
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            An aspiring data professional driven by curiosity, analytical thinking, and a passion for uncovering insights that create impact.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* left column */}
          <div className="relative animate-fade-in animation-delay-300">
            {/* profile image */}
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse"/>
              <div className= "relative glass rounded-3xl p-2 glow-border ">
                <div className="relative p-1 rounded-[2rem] bg-gradient-to-br from-violet-500/60 via-primary/30 to-transparent">
                  <img
                    src="/no-bg.png"
                    alt="Profile"
                    className="w-full aspect-[4/5] object-cover rounded-[1.8rem]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-xl font-bold text-white">
                    Adalyn Mae Beo
                  </h3>

                  <p className="text-gray-300">
                    Data Analyst
                  </p>
                </div>

                {/* floating badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span  className="text-sm font-medium"> Available for Work </span>
                  </div>
                </div>
                
                {/* stats badge
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-xs text-muted-foreground">Aspiring</div>
                  <div className="text-2xl font-bold text-primary">Data Analyst</div>
                </div> */}

              </div>
            </div>
          </div>

          {/* right column */}
          <div className="space-y-8 lg:text-left">
            {/* About */}
            <div className="space-y-6 text-lg leading-relaxed text-foreground">

              <p>
                I'm{" "}
                <span className="font-bold bg-gradient-to-r from-purple-300 to-violet-700 bg-clip-text text-transparent glow-text">
                  Adalyn Mae T. Beo
                </span>
                , an{" "}
                <span className="font-medium text-violet-400">
                  aspiring Data Analyst
                </span>{" "}
                with a degree in{" "}
                <span className="font-medium text-violet-400">
                  Bachelor of Science in Computer Science
                </span>
                , earned with{" "}
                <span className="font-medium text-violet-400">
                  Academic Distinction
                </span>{" "}
                and an overall{" "}
                <span className="font-medium text-violet-400">
                  GWA of 1.34
                </span>
                .
              </p>

              <p>
                Currently pursuing{" "}
                <span className="bg-gradient-to-r from-violet-400 to-violet-300 bg-clip-text text-transparent font-medium">
                  online courses and professional certifications
                </span>{" "}
                to further strengthen analytical and technical capabilities in data
                analytics, business intelligence, and related technologies.
              </p>

              <p>
                Seeking opportunities to bring these skills and experiences into a
                professional environment where{" "}
                <span className="text-violet-400 font-medium">
                  data can be transformed into meaningful insights
                </span>{" "}
                that support informed decision-making and business growth.
              </p>

            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Follow me: </span>
                {socialLinks.map(({ icon, href }, index) => (
                    <a
                      key={index}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                    >
                      <FontAwesomeIcon icon={icon} className="w-5 h-5" />
                    </a>
                ))}
                <a href="#projects"> <Button className="btn-primary" href="#certifications"> <ShieldCheck className="w-5 h-5"/> View Certifications </Button> </a>
                <a href="#contact"> <Button className="btn-secondary" href="#certifications"> <Handshake className="w-5 h-5"/> Connect With Me </Button> </a>

            </div>
          </div>

        </div>
      </div>




    </section>
  );
};