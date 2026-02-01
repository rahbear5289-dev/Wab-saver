import React from 'react';
import { useNavigate } from 'react-router-dom';

const GetStarted = () => {
    const navigate = useNavigate();

    const steps = [
        {
            id: 1,
            title: "Create an Account",
            desc: "Sign up in seconds to unlock your personal dashboard.",
            icon: "👤",
            color: "bg-blue-100 text-blue-600"
        },
        {
            id: 2,
            title: "Save Your URLs",
            desc: "Use WabSaver to bookmark important links instantly.",
            icon: "💾",
            color: "bg-purple-100 text-purple-600"
        },
        {
            id: 3,
            title: "Organize & Share",
            desc: "Categorize your links and access them from anywhere.",
            icon: "🚀",
            color: "bg-green-100 text-green-600"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 py-24 px-6 perspective-2000 overflow-hidden relative">
            {/* 3D Background Decorative Elements */}
            <div className="absolute top-[15%] left-[5%] w-72 h-72 bg-purple-200/40 rounded-full blur-3xl animate-float opacity-60"></div>
            <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-purple-300/30 rounded-full blur-3xl animate-float opacity-50" style={{ animationDelay: '3s' }}></div>

            <div className="max-w-5xl mx-auto preserve-3d">
                {/* Header */}
                <div className="text-center mb-24 transition-all duration-1000 transform hover:scale-105">
                    <h1 className="text-6xl md:text-8xl font-black text-purple-800 mb-8 
                         drop-shadow-[0_20px_40px_rgba(126,34,206,0.4)] tracking-tighter">
                        Nexus <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-purple-900">Activation</span>
                    </h1>
                    <p className="text-2xl text-purple-600 font-bold max-w-2xl mx-auto drop-shadow-sm">Initialize your evolution into a more organized digital existence.</p>
                </div>

                {/* Steps Section */}
                <div className="grid gap-12 mb-24">
                    {steps.map((step, index) => (
                        <div
                            key={step.id}
                            className="group relative bg-white/80 backdrop-blur-xl rounded-[3rem] p-10 shadow-xl border-t-2 border-purple-50
                                       transition-all duration-700 hover:[transform:rotateX(5deg)_rotateY(-2deg)_translateZ(40px)]
                                       hover:shadow-3d-purple flex flex-col md:flex-row items-center gap-10 cursor-pointer"
                        >
                            <div className={`w-28 h-28 rounded-[2rem] ${step.color} flex items-center justify-center text-5xl font-black shadow-lg 
                                           border-2 border-white group-hover:rotate-12 group-hover:scale-110 transition-all duration-500`}>
                                {step.icon}
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-4xl font-black text-purple-900 mb-4 flex items-center justify-center md:justify-start">
                                    <span className="text-purple-300 mr-4 opacity-50 font-black italic">0{step.id}.</span>
                                    {step.title}
                                </h3>
                                <p className="text-gray-500 text-xl font-medium leading-relaxed max-w-2xl">{step.desc}</p>
                            </div>
                            <div className="hidden md:block absolute right-10 opacity-0 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-500 text-purple-300 text-4xl">→</div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="text-center preserve-3d py-10">
                    <button
                        onClick={() => navigate('/register')}
                        className="group relative bg-gradient-to-br from-purple-600 to-purple-900 text-white px-16 py-7 rounded-[3rem] font-black text-3xl
                                   shadow-[0_15px_0_rgb(88,28,135)] transition-all duration-150 inline-flex items-center gap-6
                                   hover:shadow-[0_7px_0_rgb(88,28,135)] hover:translate-y-2
                                   active:shadow-none active:translate-y-5"
                    >
                        Activate Protocol
                        <span className="text-4xl group-hover:translate-x-4 transition-transform duration-300">⚡</span>
                        <div className="absolute inset-x-0 -bottom-4 h-2 w-3/4 mx-auto bg-purple-900/20 blur-lg transition-opacity group-hover:opacity-100 opacity-0"></div>
                    </button>

                    <div className="mt-12 flex flex-col items-center gap-3">
                        <p className="text-purple-400 text-lg font-bold">Already part of the neural network?</p>
                        <button
                            onClick={() => navigate('/login')}
                            className="px-10 py-3 bg-purple-50 text-purple-600 rounded-full font-black text-xl hover:bg-purple-100 transition-all border-2 border-transparent hover:border-purple-200">
                            Resume Session
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default GetStarted;
