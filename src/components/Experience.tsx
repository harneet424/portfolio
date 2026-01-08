import { motion } from "framer-motion"
// import { Bio } from "@/data/constants"
// Note: Bio content is mostly in Hero, but we can add a dedicated brief About section if needed.
// Based on the user request, existing portfolio has "About" in nav but content in Hero. 
// I'll skip a separate "About" text block if it's redundant, but usually it's good to have.
// Let's create a placeholder About that might just be a transition or extra details.
// Actually, looking at the Hero content, it has "I am Laxmikant..." and description.
// The Navbar has "About" link. It usually points to the Hero or a section below it. 
// I will assume Hero covers the "About" content for now, or I can add a specific "About Me" section with more depth?
// The constant `Bio.description` is already used in Hero. I will skip a duplicate About section for strictly text, 
// and instead focus on ensuring the "About" link scrolls to Hero or a specialized section.
// Let's make "About" link scroll to top/Hero. 
// However, the `navItems` have `#about`. I'll make the Hero section have id="about".

// Wait, the plan lists "About/Bio section". Let's create a component that perhaps adds more detail if available, 
// or maybe just rely on Hero. 
// Given the Bio description is long, Hero is a good place.
// I'll create an empty export or a wrapper if needed, but for now I'll just tag Hero with id="about".

// I'll switch strategy: I'll create `Experience` next.
import { experiences } from "@/data/constants"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useScrollAnimation, fadeInUp, staggerContainer } from "@/hooks/useScrollAnimation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const Experience = () => {
    const { ref, controls } = useScrollAnimation()

    return (
        <section id="experience" className="py-20 relative bg-background/50" ref={ref}>
             <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    animate={controls}
                    variants={staggerContainer}
                    className="space-y-12"
                >
                    <motion.div variants={fadeInUp} className="text-center space-y-4">
                        <h2 className="text-3xl sm:text-4xl font-bold font-heading">
                            My <span className="text-gradient">Experience</span>
                        </h2>
                        <p className="text-muted-foreground">
                            My work journey as a developer.
                        </p>
                    </motion.div>

                    <div className="relative border-l border-border/50 ml-6 md:ml-12 space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div key={index} variants={fadeInUp} className="relative pl-8 md:pl-12">
                                {/* Dot on the timeline */}
                                <div className="absolute -left-[5px] top-6 w-3 h-3 rounded-full bg-primary ring-4 ring-background shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                                
                                <Card className="glass-card border-none bg-card/40 hover:bg-card/60 transition-colors">
                                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                                        <Avatar className="h-12 w-12 border border-border">
                                            <AvatarImage src={exp.img} alt={exp.company} />
                                            <AvatarFallback>{exp.company[0]}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <CardTitle className="text-lg font-bold text-white">{exp.role}</CardTitle>
                                            <CardDescription className="text-base font-medium text-white">{exp.company}</CardDescription>
                                            <p className="text-xs text-muted-foreground">{exp.date}</p>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {exp.desc}
                                        </p>
                                        {exp.skills && (
                                            <div className="flex flex-wrap gap-2 pt-2">
                                                {exp.skills.map((skill, i) => (
                                                    <span key={i} className="text-xs px-2 py-1 rounded bg-secondary/50 text-secondary-foreground border border-white/5">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Experience
