import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-8 px-4 bg-muted/30 border-t border-border">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-serif font-semibold text-foreground">Jagan Lagisetty</p>
            <p className="text-sm text-muted-foreground">AI & Web Application Developer</p>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="p-2 text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="p-2 text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="#" className="p-2 text-muted-foreground hover:text-primary transition-colors" aria-label="Email">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">© 2025 Jagan Lagisetty. Built with passion for innovation.</p>
        </div>
      </div>
    </footer>
  )
}
