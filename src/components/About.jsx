import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 bg-dark-lighter">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <h2 className="text-3xl font-bold text-white mb-8">About Me</h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                        I am a passionate Full Stack Developer focused on building high-performance web applications with clean architecture.
                        I specialize in the MERN stack and enjoy solving real-world problems through efficient code.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        My expertise lies in creating scalable backend systems and intuitive frontend interfaces.
                        I am constantly exploring new technologies to enhance user experiences and application performance.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
