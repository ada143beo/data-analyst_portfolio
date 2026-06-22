import { Button } from "@/components/Button";
import { ListCheck, MessagesSquare,
  Download, ChevronDown
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.png"
          alt="Hero image"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#6220b2",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${
                15 + Math.random() * 20
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* main hero */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-violet-400">
                <span className="w-2 h-2 bg-purple-400 text-violet-300 rounded-full animate-pulse" />
                Data Analyst
              </span>
            </div>
            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Turning <span className="font-serif italic font-normal text-white"> data into stories </span>
                that drive
                <br />
                <span className="bg-gradient-to-r from-purple-300 to-violet-500 bg-clip-text text-transparent glow-text">smarter decisions. </span>
              </h1>
              <p className="text-lg text-foreground max-w-lg animate-fade-in animation-delay-200">
                An aspiring Data Analyst with a strong interest in transforming raw data into meaningful insights through data visualization, storytelling, and analytical thinking. Continuously developing expertise in Power BI, SQL, Python, and data analytics through personal projects and certifications.
              </p>
            </div>

            {/* buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <a href="#projects"> <Button size="lg" className="btn-primary"> <ListCheck className="w-5 h-5"/> View Projects </Button> </a>
              <a href="#contact"> <Button size="lg" className="btn-secondary"> <MessagesSquare className="w-5 h-5"/> Let's Work Together </Button> </a>
              <a href="/cv.pdf" target="_blank"> <AnimatedBorderButton size="lg">
                    <Download className="w-4 h-4" />
                    Download CV
                </AnimatedBorderButton> 
              </a>
            </div>
          </div>

          {/* Right column */}
          <div className="relative animate-fade-in animation-delay-300">
            {/* data image */}
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-brfrom-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse"/>
              <div className= "relative glass rounded-3xl p-2 glow-border animate-float">
                <video
                src="/vid.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full aspect-[5/4] object-cover rounded-2xl"
              >
                Your browser does not support the video tag.
              </video>

                {/* floating badge
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span  className="text-sm font-medium"> Available for Work </span>
                  </div>
                </div>
                {/* stats badge */}
                {/* <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">5+</div>
                  <div className="text-xs text-muted-foreground">Years Exp.</div>
                </div>  */}
              </div>
            </div>
          </div>
          
        </div>

        {/* skills section */}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
        <a href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};