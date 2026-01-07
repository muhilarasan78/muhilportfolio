import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-secondary font-semibold text-2xl md:text-3xl mb-4">Hello, I'm Muhil</h2>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        MERN Stack <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Developer</span>
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                        Building scalable full-stack web applications.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                        <a
                            href="#projects"
                            className="px-8 py-3 bg-primary text-dark font-bold rounded-full hover:bg-primary-glow transition-all flex items-center gap-2"
                        >
                            View Projects <ArrowRight className="w-5 h-5" />
                        </a>
                        <a
                            href="/resume.pdf"
                            target="_blank"
                            className="px-8 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-all flex items-center gap-2"
                        >
                            Download Resume
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3 border border-gray-600 text-gray-400 rounded-full hover:text-white hover:border-white transition-all"
                        >
                            Contact
                        </a>
                    </div>

                    <div className="mt-12 flex justify-center gap-6">
                        <a href="https://github.com/muhilarasan78" className="text-gray-400 hover:text-white transition-colors"><Github className="w-6 h-6" /></a>
                        <a href="https://www.linkedin.com/in/p-s-muhilarasan" className="text-gray-400 hover:text-pink-500 transition-colors"><Linkedin className="w-6 h-6" /></a>
                        <a href="mailto:muhilarasan78@gmail.com" className="text-gray-400 hover:text-primary transition-colors"><Mail className="w-6 h-6" /></a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
