import { useEffect } from "react"
import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import Skills from "@/components/Skills"
import Experience from "@/components/Experience"
import Projects from "@/components/Projects"
import Education from "@/components/Education"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import "./App.css"

function App() {
  useEffect(() => {
    // Add dark mode class to html element
    document.documentElement.classList.add('dark')
  }, [])

  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-primary/30">

      <Navbar />
      <main className="flex flex-col gap-0">
        <Hero />
        <div className="relative z-10 bg-background/50 backdrop-blur-3xl">
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
