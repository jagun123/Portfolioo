import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Sparkles, Code2, Bot, Star, Rocket } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "AI-Powered Customer Support Bot",
      description:
        "Built an intelligent chatbot using ChatGPT API to handle customer queries, reducing response time by 60%.",
      tech: ["Node.js", "OpenAI API", "Firebase"],
      status: "Completed",
      featured: true,
      gradient: "from-blue-500/20 via-cyan-500/10 to-blue-600/20",
      bgPattern: "bg-gradient-to-br from-blue-50/50 to-cyan-50/30 dark:from-blue-950/30 dark:to-cyan-950/20",
      icon: <Bot className="h-6 w-6 md:h-7 md:w-7" />,
      liveUrl: "https://customer-support-system-bay.vercel.app/",
      githubUrl: "https://github.com/jagun123",
      metrics: ["60% faster response", "24/7 availability", "Multi-language support"],
    },
    {
      title: "AI-based Horoscope & Astrology Web App",
      description: "Developed a platform that generates personalized predictions using AI and dynamic user inputs.",
      tech: ["React", "Node.js", "Python AI Model"],
      status: "Completed",
      featured: true,
      gradient: "from-purple-500/20 via-pink-500/10 to-purple-600/20",
      bgPattern: "bg-gradient-to-br from-purple-50/50 to-pink-50/30 dark:from-purple-950/30 dark:to-pink-950/20",
      icon: <Star className="h-6 w-6 md:h-7 md:w-7" />,
      liveUrl: "https://admin-dashboard-kohl-delta.vercel.app/",
      githubUrl: "https://github.com/jagun123",
      metrics: ["AI-powered predictions", "Real-time insights", "Personalized content"],
    },
    {
      title: "Instagram Storytelling AI Series",
      description:
        "Created an AI-driven storytelling platform generating cinematic visuals & stories for social media.",
      tech: ["Krea AI", "Python", "Figma"],
      status: "Completed",
      featured: true,
      gradient: "from-orange-500/20 via-red-500/10 to-orange-600/20",
      bgPattern: "bg-gradient-to-br from-orange-50/50 to-red-50/30 dark:from-orange-950/30 dark:to-red-950/20",
      icon: <Rocket className="h-6 w-6 md:h-7 md:w-7" />,
      liveUrl: "https://storytelling-platform-nine.vercel.app/",
      githubUrl: "https://github.com/jagun123",
      metrics: ["AI-generated stories", "Cinematic visuals", "Social media ready"],
    },
    {
      title: "AWS DevOps CI/CD Portfolio Deployment",
      description:
        "Deploying personal portfolio via Docker, Kubernetes (EKS), Jenkins CI/CD, with real-time updates from GitHub.",
      tech: ["AWS EC2", "EKS", "Jenkins", "Docker"],
      status: "In Progress",
      featured: true,
      gradient: "from-emerald-500/20 via-teal-500/10 to-emerald-600/20",
      bgPattern: "bg-gradient-to-br from-emerald-50/50 to-teal-50/30 dark:from-emerald-950/30 dark:to-teal-950/20",
      icon: <Code2 className="h-6 w-6 md:h-7 md:w-7" />,
      liveUrl: "#",
      githubUrl: "https://github.com/jagun123",
      metrics: ["Auto deployment", "Container orchestration", "CI/CD pipeline"],
    },
  ]

  return (
    <section
      id="projects"
      className="py-16 md:py-24 px-4 bg-gradient-to-br from-slate-50/90 via-white to-emerald-50/70 dark:from-slate-950/90 dark:via-gray-950 dark:to-emerald-950/40 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-slate-100/60 dark:bg-grid-slate-800/60 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.7))] dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.6))]"></div>
      <div className="absolute top-0 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-emerald-400/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-64 md:w-96 h-64 md:h-96 bg-blue-400/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 md:w-[600px] h-96 md:h-[600px] bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-500"></div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <div className="inline-flex items-center gap-2 mb-4 md:mb-6 px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-emerald-100 to-blue-100 dark:from-emerald-900/40 dark:to-blue-900/40 rounded-full border border-emerald-200/60 dark:border-emerald-800/60 shadow-lg">
            <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400 animate-pulse" />
            <span className="text-emerald-700 dark:text-emerald-300 text-xs md:text-sm font-semibold tracking-wide">
              ✨ FEATURED WORK
            </span>
          </div>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mb-6 md:mb-8 text-slate-900 dark:text-white">
            Featured{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <div className="flex items-center justify-center gap-3 md:gap-4 mb-6 md:mb-8">
            <div className="w-12 md:w-16 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full shadow-lg"></div>
            <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-lg"></div>
            <div className="w-12 md:w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full shadow-lg"></div>
          </div>

          <p className="text-base md:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-2xl md:max-w-3xl mx-auto leading-relaxed px-4">
            Innovative solutions crafted with cutting-edge technologies, showcasing expertise in AI, web development,
            and cloud infrastructure
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-12">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`group relative overflow-hidden hover:shadow-2xl hover:shadow-emerald-500/20 hover:-translate-y-2 md:hover:-translate-y-3 transition-all duration-700 border-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl ${
                project.featured ? "ring-2 ring-emerald-200/60 dark:ring-emerald-800/60" : ""
              } rounded-2xl md:rounded-3xl`}
            >
              <div
                className={`absolute inset-0 ${project.bgPattern} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
              ></div>
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent dark:from-slate-900/60 group-hover:from-white/40 dark:group-hover:from-slate-900/40 transition-all duration-700"></div>

              {project.featured && (
                <div className="absolute top-4 md:top-6 right-4 md:right-6 z-10">
                  <div className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs font-bold shadow-xl animate-pulse">
                    <Sparkles className="h-3 w-3" />
                    FEATURED
                  </div>
                </div>
              )}

              <CardHeader className="pb-4 md:pb-6 relative z-10 p-4 md:p-6">
                <div className="flex items-start gap-3 md:gap-4 mb-4">
                  <div className="p-2.5 md:p-3 bg-gradient-to-br from-emerald-100 to-blue-100 dark:from-emerald-900/40 dark:to-blue-900/40 rounded-xl md:rounded-2xl group-hover:scale-110 transition-transform duration-500 shadow-lg">
                    <div className="text-emerald-600 dark:text-emerald-400">{project.icon}</div>
                  </div>
                  <div className="flex-1">
                    <CardTitle className="font-serif text-xl md:text-2xl lg:text-3xl text-slate-900 dark:text-white leading-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-500 mb-3">
                      {project.title}
                    </CardTitle>
                    <span
                      className={`inline-block text-xs px-3 md:px-4 py-1.5 md:py-2 rounded-full font-bold tracking-wide shadow-md ${
                        project.status === "Completed"
                          ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300"
                          : "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="relative z-10 p-4 md:p-6 pt-0">
                <p className="text-slate-600 dark:text-slate-300 mb-6 md:mb-8 leading-relaxed text-base md:text-lg">
                  {project.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 md:gap-3 mb-6 md:mb-8">
                  {project.metrics.map((metric, metricIndex) => (
                    <div
                      key={metricIndex}
                      className="text-center p-2 md:p-3 bg-slate-50/80 dark:bg-slate-800/80 rounded-lg md:rounded-xl border border-slate-200/50 dark:border-slate-700/50 group-hover:bg-emerald-50/80 dark:group-hover:bg-emerald-900/20 transition-all duration-300"
                    >
                      <span className="text-xs md:text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
                        {metric}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 md:gap-3 mb-6 md:mb-8">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-xs md:text-sm bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 md:px-4 py-1.5 md:py-2 rounded-full font-semibold hover:bg-emerald-100 dark:hover:bg-emerald-900/40 hover:text-emerald-700 dark:hover:text-emerald-300 transition-all duration-300 hover:scale-105 shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                  <Button
                    size="lg"
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 md:gap-3 bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 text-white px-4 md:px-6 py-3 h-12 md:h-14 text-sm md:text-base font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl rounded-xl"
                    asChild
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 md:h-5 md:w-5" />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 md:gap-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-2 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 px-4 md:px-6 py-3 h-12 md:h-14 text-sm md:text-base font-semibold transition-all duration-300 hover:scale-105 shadow-lg rounded-xl"
                    asChild
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 md:h-5 md:w-5" />
                      Source
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
