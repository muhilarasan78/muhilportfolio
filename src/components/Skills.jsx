import { motion } from 'framer-motion';

const skillsData = [
    {
        category: "Frontend",
        skills: ["React.js", "Redux", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]
    },
    {
        category: "Backend",
        skills: ["Node.js", "Express.js"]
    },
    {
        category: "Database",
        skills: ["MongoDB", "Mongoose"]
    },
    {
        category: "Auth & APIs",
        skills: ["JWT", "REST APIs"]
    },
    {
        category: "Tools",
        skills: ["Git", "GitHub", "Postman", "Docker"]
    },
    {
        category: "Deployment",
        skills: ["Vercel", "Netlify", "Render", "AWS (Basic)"]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Skills</h2>
                    <p className="text-gray-400 text-lg">My stack for building full-stack applications</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillsData.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-dark-lighter p-6 rounded-xl border border-white/5 hover:border-primary/50 transition-colors"
                        >
                            <h3 className="text-xl font-bold text-white mb-4 border-b border-white/10 pb-2">
                                {category.category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, skillIndex) => (
                                    <span
                                        key={skillIndex}
                                        className="px-3 py-1 bg-white/5 text-gray-300 rounded-full text-sm border border-white/5 hover:text-primary hover:border-primary/30 transition-all"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
