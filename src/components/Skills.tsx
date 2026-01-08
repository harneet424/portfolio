import { motion } from "framer-motion"
import { skills } from "@/data/constants"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useScrollAnimation, fadeInUp, staggerContainer } from "@/hooks/useScrollAnimation"

const Skills = () => {
    const { ref, controls } = useScrollAnimation()

    return (
        <section id="skills" className="py-20 relative bg-background" ref={ref}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    animate={controls}
                    variants={staggerContainer}
                    className="space-y-12"
                >
                    <motion.div variants={fadeInUp} className="text-center space-y-4">
                        <h2 className="text-3xl sm:text-4xl font-bold font-heading">
                            Technical <span className="text-gradient">Skills</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Here are some of my skills on which I have been working on for the past 2 years.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {skills.map((skillCategory, index) => (
                            <motion.div key={index} variants={fadeInUp}>
                                <Card className="glass-card h-full hover:border-primary/50 transition-colors duration-300">
                                    <CardHeader>
                                        <CardTitle className="text-center text-xl">{skillCategory.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex flex-wrap justify-center gap-3">
                                            {skillCategory.skills.map((item, i) => (
                                                <div 
                                                    key={i} 
                                                    className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-background/50 hover:bg-muted transition-colors"
                                                >
                                                    <img src={item.image} alt={item.name} className="w-6 h-6" />
                                                    <span className="text-sm font-medium text-muted-foreground">{item.name}</span>
                                                </div>
                                            ))}
                                        </div>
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

export default Skills
