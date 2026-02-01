import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        product: [
            { name: 'WabSaver', href: '/wabsaver' },
            { name: 'Links', href: '/links' },
            { name: 'URLs', href: '/urls' },
        ],
        company: [
            { name: 'About Us', href: '/about' },
            { name: 'Contact', href: '/contact' },
            { name: 'Privacy Policy', href: '/privacy' },
        ],
        support: [
            { name: 'Help Center', href: '/help' },
            { name: 'FAQ', href: '/faq' },
            { name: 'Terms of Service', href: '/terms' },
        ],
    };

    const socialLinks = [
        {
            name: 'Facebook',
            href: '#',
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
            ),
        },
        {
            name: 'Twitter',
            href: '#',
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
            ),
        },
        {
            name: 'Instagram',
            href: '#',
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
            ),
        },
        {
            name: 'YouTube',
            href: '#',
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
            ),
        },
    ];

    return (
        <footer className="bg-gradient-to-b from-purple-900 to-purple-950 text-white perspective-1000 overflow-hidden relative">
            {/* 3D Background Pulse */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] animate-pulse"></div>

            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-10 preserve-3d">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16">

                    {/* Brand Section */}
                    <div className="lg:col-span-2 [transform:translateZ(30px)]">
                        <Link to="/" className="group inline-block">
                            <h2 className="text-4xl font-black text-white tracking-tighter cursor-pointer transition-all duration-500 group-hover:[transform:rotateX(10deg)_rotateY(-10deg)_translateZ(30px)] drop-shadow-[0_5px_15px_rgba(168,85,247,0.4)]">
                                Wab-saver
                            </h2>
                        </Link>
                        <p className="mt-6 text-purple-200/80 text-lg font-medium leading-relaxed max-w-sm">
                            The next generation of web resource management.
                            Secure, 3D-immersive, and lightning fast.
                        </p>

                        {/* Social Links */}
                        <div className="flex space-x-5 mt-10">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    className="w-12 h-12 bg-white/10 hover:bg-purple-600 rounded-2xl flex items-center justify-center
                                             text-purple-200 hover:text-white transition-all duration-500 
                                             hover:[transform:translateZ(20px)_rotateY(15deg)]
                                             border border-purple-500/20 shadow-xl"
                                    aria-label={social.name}
                                >
                                    <div className="transform group-hover:scale-110 transition-transform">
                                        {social.icon}
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link Columns */}
                    {[
                        { title: 'Nexus', links: footerLinks.product },
                        { title: 'Protocol', links: footerLinks.company },
                        { title: 'Support', links: footerLinks.support }
                    ].map((col, idx) => (
                        <div key={idx} className="[transform:translateZ(20px)] transition-all duration-500 hover:[transform:translateZ(40px)]">
                            <h3 className="text-xl font-black mb-8 text-white uppercase tracking-widest border-b-2 border-purple-600/30 pb-4 inline-block">
                                {col.title}
                            </h3>
                            <ul className="space-y-4">
                                {col.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            to={link.href}
                                            className="text-purple-300 hover:text-white transition-all duration-300 hover:translate-x-2 inline-flex items-center gap-2 group font-bold"
                                        >
                                            <span className="opacity-0 group-hover:opacity-100 transition-opacity">›</span>
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Newsletter Section */}
                <div className="mt-24 pt-16 border-t border-white/10 [transform:translateZ(10px)]">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 bg-white/5 backdrop-blur-md rounded-[3rem] p-10 border border-white/5 shadow-2xl">
                        <div className="max-w-lg">
                            <h3 className="text-3xl font-black text-white mb-2">Join the Vanguard</h3>
                            <p className="text-purple-200 text-lg font-medium opacity-80">Get the latest architectural updates and tool enhancements.</p>
                        </div>
                        <form className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                            <input
                                type="email"
                                placeholder="neural-id@nexus.com"
                                className="px-8 py-5 bg-purple-950/50 border-2 border-purple-800/50 rounded-2xl text-white placeholder-purple-400/50
                                         focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10
                                         min-w-[300px] font-bold text-lg"
                            />
                            <button
                                type="submit"
                                className="px-10 py-5 bg-gradient-to-br from-purple-500 to-purple-800 text-white font-black text-lg rounded-2xl
                                         shadow-[0_8px_0_rgb(88,28,135)] transition-all duration-150
                                         hover:shadow-[0_4px_0_rgb(88,28,135)] hover:translate-y-1 active:shadow-none active:translate-y-2"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-black/20 py-10 mt-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="flex flex-col items-center md:items-start gap-2">
                            <p className="text-purple-400 text-base font-bold">
                                © {currentYear} Wab-saver. All rights reserved.
                            </p>
                            <div className="h-1 w-20 bg-purple-600 rounded-full"></div>
                        </div>
                        <div className="flex flex-wrap justify-center gap-8 text-sm font-black uppercase tracking-tighter">
                            <Link to="/privacy" className="text-purple-300 hover:text-white transition-all hover:scale-110 active:scale-95">
                                Privacy Protocol
                            </Link>
                            <Link to="/terms" className="text-purple-300 hover:text-white transition-all hover:scale-110 active:scale-95">
                                System Terms
                            </Link>
                            <Link to="/cookies" className="text-purple-300 hover:text-white transition-all hover:scale-110 active:scale-95">
                                Cookie Data
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
