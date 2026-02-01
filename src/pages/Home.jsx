import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative overflow-hidden py-24 md:py-32 px-6 perspective-2000">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(126,34,206,0.15),transparent_60%)]"></div>

                {/* 3D Floating Elements */}
                <div className="absolute top-20 right-[15%] w-24 h-24 bg-purple-200/40 rounded-3xl blur-xl animate-float opacity-70 hidden md:block"></div>
                <div className="absolute bottom-20 left-[10%] w-32 h-32 bg-purple-300/30 rounded-full blur-2xl animate-float opacity-60 hidden md:block" style={{ animationDelay: '2s' }}></div>

                <div className="max-w-7xl mx-auto text-center relative z-10 preserve-3d">
                    <h1 className="text-4xl md:text-8xl font-black text-purple-800 mb-8 
                         drop-shadow-[0_15px_30px_rgba(126,34,206,0.4)]
                         [transform:translateZ(50px)] animate-[pulse_4s_ease-in-out_infinite]">
                        Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-purple-900">Wab-Saver</span>
                    </h1>
                    <p className="text-xl md:text-3xl text-purple-600 font-bold max-w-3xl mx-auto mb-12 drop-shadow-sm [transform:translateZ(30px)]">
                        Your premium sanctuary for tools, links, and persistent digital resources.
                    </p>

                    {/* 3D CTA Button */}
                    <div className="flex justify-center group">
                        <button
                            onClick={() => navigate('/get-started')}
                            className="bg-purple-600 text-white px-14 py-5 rounded-[2rem] font-black text-2xl
                                 shadow-[0_12px_0_rgb(88,28,135)] transition-all duration-150 transform
                                 hover:shadow-[0_6px_0_rgb(88,28,135)] hover:translate-y-1 group-hover:scale-105
                                 active:shadow-none active:translate-y-3 active:scale-95"
                        >
                            Get Started Free
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 md:py-32 px-6 bg-white/40 backdrop-blur-sm perspective-2000">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl md:text-6xl font-black text-center text-purple-800 mb-20 drop-shadow-lg [transform:translateZ(20px)]">
                        Why Choose Us?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
                        {[
                            { title: 'Fast & Reliable', icon: '⚡', desc: 'Lightning-fast performance powered by modern cloud infrastructure.', color: 'from-blue-400 to-purple-500' },
                            { title: 'Secure', icon: '🔒', desc: 'Your data is locked tight with enterprise-grade encryption protocol.', color: 'from-purple-500 to-indigo-600' },
                            { title: 'Easy to Use', icon: '✨', desc: 'An intuitive 3D interface designed for the next generation of web.', color: 'from-pink-500 to-purple-700' },
                        ].map((feature, i) => (
                            <div
                                key={i}
                                className="group relative p-10 bg-white rounded-[2.5rem] shadow-xl border-t-2 border-purple-50
                                           transition-all duration-500 hover:[transform:rotateX(10deg)_rotateY(-5deg)_translateY(-10px)]
                                           hover:shadow-[0_40px_60px_-15px_rgba(126,34,206,0.25)] min-h-[350px] flex flex-col items-center justify-center text-center overflow-hidden"
                            >
                                <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${feature.color}`}></div>
                                <div className="text-7xl mb-6 transform transition-transform group-hover:scale-125 group-hover:rotate-12 duration-500 group-hover:[transform:translateZ(50px)]">
                                    {feature.icon}
                                </div>
                                <h3 className="text-3xl font-black text-purple-900 mb-4 drop-shadow-sm group-hover:[transform:translateZ(30px)]">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-500 text-lg font-medium group-hover:[transform:translateZ(20px)]">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-24 px-6 bg-gradient-to-br from-purple-700 to-purple-900 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center text-white">
                        {[
                            { num: '10K+', label: 'Active Users' },
                            { num: '500K+', label: 'Links Saved' },
                            { num: '99.99%', label: 'Systems Uptime' },
                            { num: '24/7', label: 'Vip Support' },
                        ].map((stat, i) => (
                            <div key={i} className="p-8 group hover:bg-white/10 rounded-3xl transition-all duration-300 transform hover:-translate-y-2">
                                <div className="text-5xl md:text-6xl font-black mb-3 drop-shadow-[0_5px_15px_rgba(0,0,0,0.3)] 
                                              transition-transform group-hover:scale-110">
                                    {stat.num}
                                </div>
                                <div className="text-purple-200 text-lg font-bold uppercase tracking-widest transition-colors group-hover:text-white">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
