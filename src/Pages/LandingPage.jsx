import React, { useRef } from 'react';
import heroBg from '../assets/hero4.jpg';
import { Search, User, ArrowRightLeft, Target } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const container = useRef(null);
    const navigate = useNavigate();

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Animate overlay for a smooth cinematic entrance
        tl.from(".overlay", {
            opacity: 0,
            duration: 1.5,
        })
            // Nav items slide down
            .from(".nav-item", {
                y: -30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
            }, "-=1")
            // Hero text lines slide up
            .from(".hero-text", {
                y: 80,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "back.out(1.2)"
            }, "-=0.4")
            // Footer items slide up
            .from(".footer-item", {
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
            }, "-=0.5");
    }, { scope: container });

    return (
        <div
            ref={container}
            className="relative w-full h-screen bg-cover bg-center bg-no-repeat overflow-hidden font-sans"
            style={{ backgroundImage: `url(${heroBg})` }}
        >
            {/* Dark overlay to ensure text readability */}
            <div className="overlay absolute inset-0 bg-black/30" />

            {/* Navigation */}
            <nav className="relative z-10 flex items-center justify-between px-10 py-6">
                {/* Logo */}
                <div className="nav-item text-white text-2xl tracking-tight">
                    <span className="font-bold">CricGuess </span>
                    <span className="font-normal opacity-90">AI</span>
                </div>

                {/* Center Links */}
                <div className="nav-item hidden md:flex items-center space-x-8 bg-white px-8 py-3 rounded-full text-sm font-medium text-gray-800 shadow-sm">
                    <a href="#" className="hover:text-gray-500 transition-colors">Dashboard</a>
                    <a href="#" className="hover:text-gray-500 transition-colors">Leaderboard</a>
                    <a href="#" className="hover:text-gray-500 transition-colors">Matches</a>
                    <a href="#" className="hover:text-gray-500 transition-colors">Rules</a>
                </div>

                {/* Right Icons */}
                <div className="nav-item flex items-center space-x-6 bg-white px-6 py-3 rounded-full text-gray-800 shadow-sm">
                    <button className="hover:text-gray-500 transition-colors">
                        <Search size={18} strokeWidth={2} />
                    </button>
                    <button className="hover:text-gray-500 transition-colors">
                        <User size={18} strokeWidth={2} />
                    </button>
                    <button className="hover:text-gray-500 transition-colors">
                        <ArrowRightLeft size={18} strokeWidth={2} />
                    </button>
                    <button className="relative hover:text-gray-500 transition-colors">
                        <Target size={18} strokeWidth={2} />
                        {/* Notification Dot */}
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
                    </button>
                </div>
            </nav>

            {/* Hero Content */}
            <div className="relative z-10 flex flex-col justify-center h-[calc(100vh-200px)] px-10 md:px-20 max-w-5xl">
                <h1 className="text-white text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.1] tracking-tight font-medium drop-shadow-sm flex flex-col">
                    <span className="overflow-hidden pb-2">
                        <span className="hero-text block">Predict the</span>
                    </span>
                    <span className="overflow-hidden pb-2">
                        <span className="hero-text block">future of cricket.</span>
                    </span>
                </h1>
            </div>

            {/* Bottom Footer Area */}
            <div className="absolute bottom-0 left-0 w-full px-10 md:px-20 pb-10 z-10">
                <div className="footer-item w-full h-[1px] bg-white/30 mb-6"></div>
                <div className="flex items-center justify-between">
                    <p className="footer-item text-white text-sm font-medium tracking-wide drop-shadow-md">
                        Powered by AI Analytics
                    </p>
                    <button className="footer-item bg-white text-black px-8 py-3 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors shadow-sm" onClick={() => navigate('/game')}>
                        Start Guessing
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
