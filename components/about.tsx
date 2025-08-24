import { Card, CardContent } from "@/components/ui/card"
import { Target, Lightbulb, Rocket } from "lucide-react"

export function About() {
  const highlights = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "Focused on creating AI-powered solutions that solve real-world problems",
    },
    {
      icon: Lightbulb,
      title: "Innovation First",
      description: "Always exploring cutting-edge technologies and modern development practices",
    },
    {
      icon: Rocket,
      title: "Growth Mindset",
      description: "Continuously learning and adapting to the evolving tech landscape",
    },
  ]

  return (
    <section
      id="about"
      className="py-20 px-4 bg-gradient-to-br from-gray-50/50 via-background to-emerald-50/30 dark:from-gray-950/50 dark:via-background dark:to-emerald-950/20 relative overflow-hidden"
    >
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-full">
            <span className="text-emerald-700 dark:text-emerald-300 text-sm font-medium">Introduction</span>
          </div>
          <h2 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl mb-6 text-foreground">
            About <span className="text-emerald-600">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-xl leading-relaxed text-foreground font-light">
              A <span className="font-semibold text-emerald-600">results-driven professional</span> with a background in
              customer support, now transforming into a full-stack innovator. Skilled in building web and mobile
              applications using AI, React, and modern technologies.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Currently advancing expertise in <span className="font-semibold text-blue-600">AWS and DevOps</span> to
              deliver scalable, automated, and cloud-native solutions. I'm passionate about leveraging artificial
              intelligence to solve real-world problems and create meaningful user experiences.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600 mb-1">5+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">2+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-1">10+</div>
                <div className="text-sm text-muted-foreground">Technologies</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 group-hover:scale-110 transition-transform duration-300">
                      <highlight.icon className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-serif font-semibold text-lg text-foreground mb-2 group-hover:text-emerald-600 transition-colors duration-300">
                        {highlight.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">{highlight.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
