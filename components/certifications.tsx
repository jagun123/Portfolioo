import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, BookOpen, Brain } from "lucide-react"

export function Certifications() {
  const certifications = [
    {
      icon: Award,
      title: "AWS DevOps",
      status: "Ongoing",
      description: "Advanced cloud infrastructure and deployment automation",
    },
    {
      icon: BookOpen,
      title: "Docker & Kubernetes for Beginners",
      status: "Completed",
      description: "Udemy - Container orchestration and management",
    },
    {
      icon: Brain,
      title: "AI Integration in Applications",
      status: "Completed",
      description: "OpenAI Developer Track - Building AI-powered solutions",
    },
  ]

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-12 text-foreground">
          Certifications & Learning
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="text-center">
                <div className="mx-auto p-3 bg-primary/10 rounded-full w-fit mb-4">
                  <cert.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-serif text-lg text-foreground">{cert.title}</CardTitle>
                <span
                  className={`text-sm px-3 py-1 rounded-full w-fit mx-auto ${
                    cert.status === "Completed" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"
                  }`}
                >
                  {cert.status}
                </span>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground text-sm">{cert.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
