import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Global Store Performance Dashboard | Personal Project",
    description: "A multi-page sales analytics dashboard built to analyze 3.41M orders and monitor revenue trends, product performance, and business metrics. Relational modeling and data preparation were implemented to support consistent reporting and interactive analysis.",
    video: "/projects/project_1.mp4",
    tags: ["PowerBI"],
    link: "",
  },
  {
    title: "Atlas Labs HR Analytics Dashboard | Personal Project",
    description: "An HR analytics dashboard designed to explore workforce metrics and investigate factors contributing to the 16.1% attrition rate. Power Query transformations and DAX measures enabled interactive analysis of employee performance and organizational trends.",
    video: "/projects/project_2.mp4",
    tags: ["PowerBI"],
    link: "",
  },
  {
    title: "Chocolate Company Business Performance Dashboard | Personal Project",
    description: "A business dashboard developed to analyze the sale of 3M items and evaluate brand performance across products and regions. Data modeling and DAX calculations supported dynamic analysis and operational reporting.",
    video: "/projects/project_3.mp4",
    tags: ["PowerBI"],
    link: "",
  },
  {
    title: "Job Market Trends and Workforce Insights Dashboard | Personal Project",
    description: "A dashboard analyzing more than 410K job postings to uncover trends in salaries, locations, benefits, and in-demand skills. Data transformation techniques were applied to standardize fields and support large-scale workforce analysis.",
    video: "/projects/project_4.mp4",
    tags: ["PowerBI"],
    link: "",
  },
  {
    title: "General Hospital Operations Dashboard | Personal Project",
    description: "A multi-page healthcare dashboard integrating operational, financial, patient, and consultant metrics into a unified reporting solution. Interactive visualizations enabled analysis across key areas of hospital performance and resource utilization.",
    video: "/projects/project_5.mp4",
    tags: ["Python - Plotly", "Python - Dash"],
    link: "https://hospital-dashboard-krmz.onrender.com/",
  },
  {
    title: "Human Resources Analytics Dashboard | Personal Project",
    description: "An interactive HR dashboard developed with Plotly and Dash to visualize employee metrics and workforce trends. Pandas was used to prepare and analyze data, enabling effective exploration through customized visualizations.",
    video: "/projects/project_6.mp4",
    tags: ["Python - Plotly", "Python - Dash"],
    link: "",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            From raw data to
            <span className="font-serif italic font-normal text-white">
              {" "}
              visualization.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
              Hands-on projects demonstrating data modeling, transformation, and dashboard
              development across business and workforce datasets.
          </p>
        </div>

        {/* projects grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <article
              key={idx}
              className="group relative overflow-hidden rounded-3xl glass border border-white/10 bg-card/40 hover:border-primary/40 transition-all duration-500 animate-fade-in"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Preview */}
              <div className="relative aspect-video overflow-hidden group">
                <video
                  src={project.video}
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                >
                  Your browser does not support the video tag.
                </video>

                {/* Top/Bottom Shading Overlays to maximize control visibility against light videos */}
                <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />

                {/* Floating Tags with increased background opacity and solid borders */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none">
                  {project.tags.slice(0, 2).map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="
                        px-3 py-1 
                        rounded-full 
                        bg-background/90 
                        backdrop-blur-md 
                        text-xs font-semibold 
                        text-foreground 
                        border border-border/80 
                        shadow-md
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-7 space-y-5">
                {/* Title */}
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold leading-snug group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  {/* Remaining Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(2).map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="
                          px-3 py-1.5
                          rounded-full
                          bg-primary/5
                          border border-primary/10
                          text-xs font-medium
                          text-muted-foreground
                          hover:border-primary/40
                          hover:text-primary
                          transition-all
                        "
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Project Link */}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex items-center gap-2
                        rounded-full
                        px-4 py-2
                        bg-primary/10
                        border border-primary/20
                        text-sm font-medium text-primary
                        hover:bg-primary hover:text-primary-foreground
                        transition-all duration-300
                      "
                    >
                      View Project
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

    </section>
  );
};