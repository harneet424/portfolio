import { education } from "@/data/constants"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useScrollAnimation, fadeInUp, staggerContainer } from "@/hooks/useScrollAnimation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { motion } from "framer-motion"

const Education = () => {
    const { ref, controls } = useScrollAnimation()

    return (
        <section id="education" className="py-20 relative bg-background" ref={ref}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    animate={controls}
                    variants={staggerContainer}
                    className="space-y-12"
                >
                    <motion.div variants={fadeInUp} className="text-center space-y-4">
                        <h2 className="text-3xl sm:text-4xl font-bold font-heading">
                            My <span className="text-gradient">Education</span>
                        </h2>
                        <p className="text-muted-foreground">
                            My academic journey.
                        </p>
                    </motion.div>

                    <div className="relative border-l border-border/50 ml-6 md:ml-12 space-y-12">
                        {education.map((edu, index) => (
                            <motion.div key={index} variants={fadeInUp} className="relative pl-8 md:pl-12">
                                <div className="absolute -left-[5px] top-6 w-3 h-3 rounded-full bg-primary ring-4 ring-background shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                                
                                <Card className="glass-card border-none bg-card/40 hover:bg-card/60 transition-colors">
                                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                                        <Avatar className="h-12 w-12 border border-border">
                                            <AvatarImage src={edu.img} alt={edu.school} />
                                            <AvatarFallback>{edu.school[0]}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <CardTitle className="text-lg font-bold text-foreground">{edu.school}</CardTitle>
                                            <CardDescription className="text-base font-medium text-primary/80">{edu.degree}</CardDescription>
                                            <p className="text-xs text-muted-foreground">{edu.date}</p>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                        {edu.grade && (
                                            <p className="text-sm font-semibold text-foreground">Grade: {edu.grade}</p>
                                        )}
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {edu.desc}
                                        </p>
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

export default Education
