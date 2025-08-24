"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Phone, MapPin, Download } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-20 md:pt-32 pb-16 md:pb-20 px-4 overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-background to-blue-50/50 dark:from-emerald-950/30 dark:via-background dark:to-blue-950/30"></div>
      <div className="absolute top-10 md:top-20 left-5 md:left-10 w-48 md:w-72 h-48 md:h-72 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 md:bottom-20 right-5 md:right-10 w-64 md:w-96 h-64 md:h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="container mx-auto max-w-6xl text-center relative z-10 w-full">
        <div className="mb-8 md:mb-12">
          <div className="inline-block mb-4 md:mb-6 px-3 md:px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-full shadow-lg">
            <span className="text-emerald-700 dark:text-emerald-300 text-xs md:text-sm font-medium">
              🚀 Available for Opportunities
            </span>
          </div>

          <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-4 md:mb-6 text-foreground leading-tight">
            Jagan{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Lagisetty
            </span>
          </h1>

          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-muted-foreground mb-6 md:mb-8 font-light">
            AI & Web Application Developer
          </h2>

          <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 mx-auto mb-6 md:mb-8 rounded-full shadow-lg"></div>

          <p className="text-base md:text-lg lg:text-xl text-foreground max-w-2xl md:max-w-3xl mx-auto leading-relaxed font-light px-4">
            Transforming ideas into intelligent applications with cutting-edge AI and cloud technologies
          </p>
        </div>

        <div className="mb-8 md:mb-12">
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center mb-6">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 text-white px-6 md:px-8 py-4 h-14 md:h-16 text-base md:text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              asChild
            >
              <a href="mailto:jaganlagisetty14@gmail.com" className="flex items-center justify-center gap-3">
                <Mail className="h-5 w-5 md:h-6 md:w-6" />
                <div className="flex flex-col items-start">
                  <span className="text-xs opacity-90">Email Me</span>
                  <span className="text-sm md:text-base font-bold">jaganlagisetty14@gmail.com</span>
                </div>
              </a>
            </Button>

            <Button
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 md:px-8 py-4 h-14 md:h-16 text-base md:text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              asChild
            >
              <a href="tel:+919177910890" className="flex items-center justify-center gap-3">
                <Phone className="h-5 w-5 md:h-6 md:w-6" />
                <div className="flex flex-col items-start">
                  <span className="text-xs opacity-90">Call Me</span>
                  <span className="text-sm md:text-base font-bold">+91 9177910890</span>
                </div>
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 max-w-2xl mx-auto mb-8">
            <Button
              variant="outline"
              size="lg"
              className="flex items-center justify-center gap-2 h-12 md:h-14 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-2 border-gray-200/50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <MapPin className="h-4 w-4 md:h-5 md:w-5 text-gray-600 dark:text-gray-400" />
              <span className="text-sm md:text-base font-medium">Hyderabad</span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="flex items-center justify-center gap-2 h-12 md:h-14 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-2 border-blue-200/50 dark:border-blue-700/50 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 hover:scale-105 shadow-lg"
              asChild
            >
              <a href="https://linkedin.com/in/jagan-lagisetty" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-4 w-4 md:h-5 md:w-5 text-blue-600" />
                <span className="text-sm md:text-base font-medium">LinkedIn</span>
              </a>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="flex items-center justify-center gap-2 h-12 md:h-14 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-2 border-gray-200/50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 hover:scale-105 shadow-lg col-span-2 sm:col-span-1"
              asChild
            >
              <a href="https://github.com/jagun123" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 md:h-5 md:w-5 text-gray-600 dark:text-gray-400" />
                <span className="text-sm md:text-base font-medium">GitHub</span>
              </a>
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-6 md:px-8 py-4 h-14 md:h-16 text-base md:text-lg font-medium shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View My Work
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto px-6 md:px-8 py-4 h-14 md:h-16 text-base md:text-lg font-medium bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-2 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-all duration-300 hover:scale-105 shadow-lg"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Get In Touch
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto px-6 md:px-8 py-4 h-14 md:h-16 text-base md:text-lg font-medium bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-2 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-all duration-300 hover:scale-105 shadow-lg flex items-center gap-2"
          >
            <Download className="h-5 w-5" />
            Resume
          </Button>
        </div>
      </div>
    </section>
  )
}
