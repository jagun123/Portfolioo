import { Card, CardContent } from "@/components/ui/card"
import { Brain, Code, Cloud, Wrench, Zap } from "lucide-react"

export function Skills() {
  const skillCategories = [
    {
      icon: Brain,
      title: "AI & Machine Learning",
      skills: ["ChatGPT API", "Generative AI", "AI-powered automation"],
      color: "emerald",
    },
    {
      icon: Code,
      title: "Web & App Development",
      skills: ["React", "React Native", "Node.js", "JavaScript", "Python"],
      color: "blue",
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      skills: ["AWS (EC2, S3, Lambda, EKS)", "Docker", "Kubernetes", "Jenkins", "CI/CD"],
      color: "purple",
    },
    {
      icon: Wrench,
      title: "Other Skills",
      skills: ["Agile methodologies", "API integration", "UI/UX optimization", "Bash scripting"],
      color: "orange",
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/30 via-background to-blue-50/20 dark:from-emerald-950/10 dark:via-background dark:to-blue-950/10"></div>
      <div className="absolute top-10 right-10 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
            <span className="text-blue-700 dark:text-blue-300 text-sm font-medium">Expertise</span>
          </div>
          <h2 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl mb-6 text-foreground">
            Core <span className="text-blue-600">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive technical expertise across modern development stack
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${
                  category.color === "emerald"
                    ? "from-emerald-500/5 to-emerald-600/10"
                    : category.color === "blue"
                      ? "from-blue-500/5 to-blue-600/10"
                      : category.color === "purple"
                        ? "from-purple-500/5 to-purple-600/10"
                        : "from-orange-500/5 to-orange-600/10"
                } opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              ></div>

              <CardContent className="p-8 relative z-10">
                <div className="flex flex-col items-center text-center mb-6">
                  <div
                    className={`p-4 rounded-2xl mb-4 ${
                      category.color === "emerald"
                        ? "bg-emerald-100 dark:bg-emerald-900/30"
                        : category.color === "blue"
                          ? "bg-blue-100 dark:bg-blue-900/30"
                          : category.color === "purple"
                            ? "bg-purple-100 dark:bg-purple-900/30"
                            : "bg-orange-100 dark:bg-orange-900/30"
                    } group-hover:scale-110 transition-transform duration-300`}
                  >
                    <category.icon
                      className={`h-8 w-8 ${
                        category.color === "emerald"
                          ? "text-emerald-600"
                          : category.color === "blue"
                            ? "text-blue-600"
                            : category.color === "purple"
                              ? "text-purple-600"
                              : "text-orange-600"
                      }`}
                    />
                  </div>
                  <h3 className="font-serif font-semibold text-xl text-foreground group-hover:text-emerald-600 transition-colors duration-300">
                    {category.title}
                  </h3>
                </div>

                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li
                      key={skillIndex}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center gap-2 text-sm"
                    >
                      <Zap className="h-3 w-3 text-emerald-500 flex-shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
