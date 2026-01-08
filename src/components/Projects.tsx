import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { projects } from "@/data/constants"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, ExternalLink } from "lucide-react"
import { useScrollAnimation, fadeInUp } from "@/hooks/useScrollAnimation"

const Projects = () => {
    const { ref, controls } = useScrollAnimation()
    const [filter, setFilter] = useState("all")

    const uniqueCategories = ["all", ...new Set(projects.map(item => item.category.toLowerCase()))]

    const filteredProjects = filter === "all" 
        ? projects 
        : projects.filter(project => project.category.toLowerCase() === filter)

    return (
        <section id="projects" className="py-20 relative bg-background" ref={ref}>
             <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial="hidden"
                    animate={controls}
                    variants={fadeInUp}
                    className="space-y-12"
                >
                    <div className="text-center space-y-4">
                        <h2 className="text-3xl sm:text-4xl font-bold font-heading">
                            Featured <span className="text-gradient">Projects</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            I have worked on a wide range of projects. Here are some of my projects.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4">
                        {uniqueCategories.map((category) => (
                            <Button
                                key={category}
                                variant={filter === category ? "default" : "outline"}
                                onClick={() => setFilter(category)}
                                className="capitalize rounded-full min-w-[100px]"
                            >
                                {category}
                            </Button>
                        ))}
                    </div>

                    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence>
                            {filteredProjects.map((project) => (
                                <motion.div
                                    key={project.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Card className="glass-card h-full flex flex-col overflow-hidden group hover:border-primary/50 transition-colors">
                                        <div className="relative overflow-hidden aspect-video">
                                            <img 
                                                src={project.image} 
                                                alt={project.title} 
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                                <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 hover:text-white rounded-full" asChild>
                                                    <a href={project.github} target="_blank" rel="noreferrer">
                                                        <Github className="w-6 h-6" />
                                                    </a>
                                                </Button>
                                                {project.webapp && (
                                                     <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 hover:text-white rounded-full" asChild>
                                                        <a href={project.webapp} target="_blank" rel="noreferrer">
                                                            <ExternalLink className="w-6 h-6" />
                                                        </a>
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                        <CardHeader>
                                            <CardTitle className="text-xl">{project.title}</CardTitle>
                                            <CardDescription className="text-xs">{project.date}</CardDescription>
                                        </CardHeader>
                                        <CardContent className="flex-1">
                                            <p className="text-sm text-muted-foreground line-clamp-3">
                                                {project.description}
                                            </p>
                                        </CardContent>
                                        <CardFooter className="flex flex-wrap gap-2 pt-4 border-t border-border/50 bg-muted/20">
                                            {project.tags.map((tag, i) => (
                                                <Badge key={i} variant="secondary" className="text-xs font-normal">
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </CardFooter>
                                    </Card>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}

export default Projects
