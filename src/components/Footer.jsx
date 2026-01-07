import { Code2, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark-lighter py-8 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                    <Code2 className="text-primary w-6 h-6" />
                    <span className="text-white font-bold tracking-wider">Dev<span className="text-primary">Portfolio</span></span>
                </div>

                <p className="text-gray-500 text-sm flex items-center gap-1">
                    Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by Muhil © {new Date().getFullYear()}
                </p>
            </div>
        </footer>
    );
};

export default Footer;
