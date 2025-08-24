import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building } from "lucide-react"

export function Experience() {
  return (
    <section id="experience" className="py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-12 text-foreground">
          Professional Experience
        </h2>

        <div className="space-y-6">
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Building className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="font-serif text-xl text-foreground">Customer Support Executive</CardTitle>
                  <p className="text-muted-foreground">myPaisaa • Apr 2025 – Present</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  Managed customer support operations via email, resolving inquiries and maintaining CRM logs
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  Collaborated with internal teams to enhance product usability, contributing to process automation
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  Upsold financial products and provided proactive customer solutions
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Building className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="font-serif text-xl text-foreground">Marketing & Branding Associate</CardTitle>
                  <p className="text-muted-foreground">D-Global • 1 Year</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  Designed corporate marketing materials and ran bulk email campaigns with a 20% open rate
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  Generated 5,000+ qualified leads and improved candidate engagement by 30%
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
