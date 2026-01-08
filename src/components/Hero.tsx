import { motion } from "framer-motion"
import { Bio } from "@/data/constants"
import Typewriter from "typewriter-effect"
import { Button } from "@/components/ui/button"
import { Globe } from "@/components/ui/globe"
import { Code2, Database } from "lucide-react"

const Hero = () => {
    return (
        <section id="about" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0b1121] to-black">
            
            {/* Background Gradients */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse delay-1000"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                
                {/* Left: Text Content */}
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6 text-center lg:text-left order-2 lg:order-1"
                >
                    <div className="inline-block px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-white text-sm font-medium mb-2 glass-card">
                        Welcome to my portfolio
                    </div>
                    
                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-heading tracking-tight leading-tight">
                        Hi, I am <br />
                        <span className="text-gradient drop-shadow-sm">{Bio.name}</span>
                    </h1>

                    <div className="text-xl sm:text-2xl text-muted-foreground font-medium h-[60px] flex items-center justify-center lg:justify-start">
                        <span className="mr-2">I am a</span>
                        <span className="text-foreground">
                            <Typewriter
                                options={{
                                    strings: Bio.roles,
                                    autoStart: true,
                                    loop: true,
                                    cursor: "_",
                                }}
                            />
                        </span>
                    </div>

                    <p className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed">
                        {Bio.description}
                    </p>

                    <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                        <Button size="lg" className="rounded-full px-8 text-lg shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-shadow duration-300" asChild>
                            <a href={Bio.github} target="_blank" rel="noreferrer">Check Github</a>
                        </Button>
                        <Button size="lg" variant="outline" className="rounded-full px-8 text-lg border-primary/50 text-primary hover:bg-primary/10 transition-colors" asChild>
                            <a href={Bio.resume} target="_blank" rel="noreferrer">Check Resume</a>
                        </Button>
                    </div>
                </motion.div>

                {/* Right: Globe & Developer Animation */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative order-1 lg:order-2 flex justify-center items-center h-[500px] lg:h-[700px]"
                >
                    {/* 3D Globe */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-60 mix-blend-plus-lighter">
                         <Globe className="w-[600px] h-[600px]" />
                    </div>

                    {/* Developer Floating Card Animation */}
                    <div className="relative z-20 animate-float">
                         <div className="relative w-72 h-44 bg-slate-900/80 backdrop-blur-xl rounded-xl border border-slate-700/50 shadow-2xl p-4 overflow-hidden group hover:scale-105 transition-transform duration-500">
                            {/* Window Header */}
                            <div className="flex items-center gap-2 mb-3 border-b border-slate-700/50 pb-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                                <span className="ml-auto text-[10px] text-slate-400 font-mono">dev.tsx</span>
                            </div>
                            {/* Code Content */}
                            <div className="space-y-2 font-mono text-[10px] text-slate-300">
                                <div className="flex gap-2">
                                    <span className="text-purple-400">const</span>
                                    <span className="text-blue-400">Developer</span>
                                    <span className="text-white">=</span>
                                    <span className="text-white">{"{"}</span>
                                </div>
                                <div className="pl-4 flex gap-2">
                                    <span className="text-slate-400">name:</span>
                                    <span className="text-green-400">"{Bio.name}"</span>,
                                </div>
                                <div className="pl-4 flex gap-2">
                                    <span className="text-slate-400">skills:</span>
                                    <span className="text-white">[</span>
                                    <span className="text-green-400">"React"</span>,
                                    <span className="text-green-400">"Node"</span>
                                    <span className="text-white">]</span>
                                </div>
                                <div>
                                    <span className="text-white">{"}"}</span>;
                                </div>
                                <div className="animate-pulse flex gap-2 items-center mt-2">
                                    <span className="text-purple-400">{">"}</span>
                                    <span className="w-2 h-4 bg-blue-500"></span>
                                </div>
                            </div>

                            {/* Floating Icons */}
                            <div className="absolute -right-8 -top-8 p-3 glass-card rounded-xl animate-float delay-700">
                                <Code2 className="w-6 h-6 text-purple-400" />
                            </div>
                            <div className="absolute -left-6 -bottom-4 p-3 glass-card rounded-xl animate-float delay-1000">
                                <Database className="w-6 h-6 text-blue-400" />
                            </div>
                         </div>
                    </div>
                </motion.div>
            </div>
            
            {/* Scroll Indicator */}
            <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-primary to-transparent"></div>
                <span className="text-xs text-muted-foreground tracking-widest uppercase">Scroll</span>
            </motion.div>
        </section>
    )
}

export default Hero
