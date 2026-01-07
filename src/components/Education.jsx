import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';

const Education = () => {
    const education = [
        {
            degree: "Bachelor of Technology in Computer Science",
            institution: "University Name",
            year: "2020 - 2024",
            description: "Focused on Data Structures, Algorithms, and Web Technologies. Graduated with honors."
        },
        {
            degree: "Full Stack Web Development",
            institution: "Online Platform / Bootcamp",
            year: "2023",
            description: "Intensive bootcamp covering React, Node.js, Express, and MongoDB."
        }
    ];

    const certifications = [
        {
            name: "MERN Stack Specialist",
            issuer: "Certification Authority",
            year: "2023"
        },
        {
            name: "React Developer",
            issuer: "Certification Authority",
            year: "2023"
        }
    ];

    return (
        <section id="education" className="py-20 bg-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Education & Certifications</h2>
                    <p className="text-gray-400 text-lg">My academic excellence and professional achievements</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Education */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <GraduationCap className="w-8 h-8 text-primary" />
                            <h3 className="text-2xl font-bold text-white">Education</h3>
                        </div>
                        <div className="space-y-8">
                            {education.map((edu, index) => (
                                <div key={index} className="relative pl-8 border-l-2 border-white/10">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary" />
                                    <h4 className="text-xl font-bold text-white mb-1">{edu.degree}</h4>
                                    <p className="text-primary mb-2">{edu.institution}</p>
                                    <span className="text-sm text-gray-500 mb-4 block">{edu.year}</span>
                                    <p className="text-gray-400">{edu.description}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Certifications */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <Award className="w-8 h-8 text-primary" />
                            <h3 className="text-2xl font-bold text-white">Certifications</h3>
                        </div>
                        <div className="space-y-6">
                            {certifications.map((cert, index) => (
                                <div key={index} className="bg-dark-lighter p-6 rounded-xl border border-white/5 hover:border-primary/50 transition-colors">
                                    <h4 className="text-lg font-bold text-white mb-2">{cert.name}</h4>
                                    <div className="flex justify-between items-center text-gray-400">
                                        <span>{cert.issuer}</span>
                                        <span className="text-sm">{cert.year}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Education;
