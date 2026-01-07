import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
    {
        title: "Full-Stack E-Commerce Platform",
        description: "A comprehensive shopping experience with user authentication, product management, cart functionality, and secure payments.",
        tech: ["MERN Stack", "JWT", "Stripe", "Redux"],
        features: ["User Authentication", "Admin Dashboard", "Payment Integration", "Order History"],
        github: "https://github.com/muhilarasan78", // Placeholder if specific link not provided
        live: "#"
    },
    {
        title: "Task Management App",
        description: "A productivity tool for teams to manage tasks with role-based access control and real-time status updates.",
        tech: ["MERN Stack", "Redux", "Socket.io", "Tailwind"],
        features: ["Role-based Access", "Real-time Updates", "Drag & Drop", "Team Collaboration"],
        github: "https://github.com/muhilarasan78",
        live: "#"
    },
    {
        title: "Social Media Platform",
        description: "A community platform allowing users to share posts, interact with others, and build a network.",
        tech: ["MERN Stack", "Cloudinary", "Socket.io"],
        features: ["Post Creation", "Likes & Comments", "Follow System", "Real-time Notifications"],
        github: "https://github.com/muhilarasan78",
        live: "#"
    },
    {
        title: "Job Portal / LMS",
        description: "A platform for job seekers and employers to connect, featuring advanced search and application management.",
        tech: ["MERN Stack", "Redux ToolKit", "REST API"],
        features: ["Advanced Search", "CRUD Operations", "Application Tracking", "Profile Management"],
        github: "https://github.com/muhilarasan78",
        live: "#"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-dark-lighter">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
                    <p className="text-gray-400 text-lg">Some of my recent work</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-dark p-6 rounded-xl border border-white/5 hover:border-primary/50 transition-all group"
                        >
                            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                {project.title}
                            </h3>
                            <p className="text-gray-400 mb-6 h-20 overflow-hidden text-ellipsis">
                                {project.description}
                            </p>

                            <div className="mb-6">
                                <h4 className="text-sm font-semibold text-gray-300 mb-2">Key Features:</h4>
                                <ul className="list-disc list-inside text-gray-500 text-sm grid grid-cols-2 gap-1">
                                    {project.features.map((feature, i) => (
                                        <li key={i}>{feature}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-4">
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-white hover:text-primary transition-colors"
                                >
                                    <Github className="w-5 h-5" /> Code
                                </a>
                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-white hover:text-primary transition-colors"
                                >
                                    <ExternalLink className="w-5 h-5" /> Live Demo
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
