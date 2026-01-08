import { motion } from "framer-motion"
import { Bio } from "@/data/constants"
import { useScrollAnimation, fadeInUp } from "@/hooks/useScrollAnimation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Linkedin, Twitter, Instagram } from "lucide-react"

const Contact = () => {
    const { ref, controls } = useScrollAnimation()

    return (
        <section id="contact" className="py-20 relative bg-background/50" ref={ref}>
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    animate={controls}
                    variants={fadeInUp}
                    className="space-y-12 text-center"
                >
                    <div className="space-y-4">
                        <h2 className="text-3xl sm:text-4xl font-bold font-heading">
                            Get In <span className="text-gradient">Touch</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Feel free to reach out to me for any questions or opportunities.
                        </p>
                    </div>

                    <Card className="glass-card max-w-2xl mx-auto">
                        <CardHeader>
                            <CardTitle className="text-2xl">Contact Me</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <p className="text-lg font-medium text-foreground">
                                {Bio.name}
                            </p>
                            
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <Button size="lg" className="w-full sm:w-auto" asChild>
                                    <a href={`mailto:${Bio.email}`}>
                                        <Mail className="mr-2 w-5 h-5" /> Email Me
                                    </a>
                                </Button>
                                <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                                    <a href={Bio.linkedin} target="_blank" rel="noreferrer">
                                        <Linkedin className="mr-2 w-5 h-5" /> LinkedIn
                                    </a>
                                </Button>
                            </div>

                            <div className="flex justify-center gap-4 mt-8 pt-6 border-t border-border">
                                <a href={Bio.twitter} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-secondary/50 hover:bg-primary hover:text-primary-foreground transition-colors">
                                    <Twitter className="w-5 h-5" />
                                </a>
                                <a href={Bio.insta} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-secondary/50 hover:bg-primary hover:text-primary-foreground transition-colors">
                                    <Instagram className="w-5 h-5" />
                                </a>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    )
}

export default Contact
