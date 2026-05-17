import React, { useRef } from 'react';
import { Search, User, ArrowRightLeft, Target, Check, X, HelpCircle, Activity, TrendingUp } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import heroBg from '../assets/hero3.jpg';

const GuessingPage = () => {
    const container = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from('.overlay', { opacity: 0, duration: 1.5 })
            .from('.nav-item', { y: -30, opacity: 0, duration: 0.8, stagger: 0.1 }, '-=1')
            .from('.main-card', { y: 50, opacity: 0, duration: 1 }, '-=0.6')
            .from('.question-element', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.5')
            .from('.side-card', { y: 50, opacity: 0, duration: 0.8, stagger: 0.15 }, '-=0.8')
            .from('.list-item', { x: 16, opacity: 0, duration: 0.45, stagger: 0.08 }, '-=0.5')
            .from('.confidence-element', { scale: 0.92, opacity: 0, duration: 0.5 }, '-=0.3')
            .from('.progress-fill', { width: '0%', duration: 1.2, ease: 'power4.out' }, '-=0.2');
    }, { scope: container });

    return (
        <div
            ref={container}
            className="relative w-full h-screen bg-cover bg-center bg-no-repeat overflow-hidden font-sans flex flex-col"
            style={{ backgroundImage: `url(${heroBg})` }}
        >
            {/* Overlay */}
            <div className="overlay absolute inset-0 bg-black/25 pointer-events-none" />

            {/* Navigation */}
            <nav className="relative z-10 flex items-center justify-between px-10 py-6 shrink-0">
                <div className="nav-item text-white text-2xl tracking-tight drop-shadow-sm">
                    <span className="font-bold">CricGuess </span>
                    <span className="font-normal opacity-90">AI</span>
                </div>

                <div className="nav-item hidden md:flex items-center space-x-8 bg-white px-8 py-3 rounded-full text-sm font-medium text-gray-800 shadow-sm">
                    <a href="#" className="hover:text-gray-500 transition-colors">Dashboard</a>
                    <a href="#" className="hover:text-gray-500 transition-colors">Leaderboard</a>
                    <a href="#" className="hover:text-gray-500 transition-colors">Matches</a>
                    <a href="#" className="hover:text-gray-500 transition-colors">Rules</a>
                </div>

                <div className="nav-item flex items-center space-x-6 bg-white px-6 py-3 rounded-full text-gray-800 shadow-sm">
                    <button className="hover:text-gray-500 transition-colors"><Search size={18} strokeWidth={2} /></button>
                    <button className="hover:text-gray-500 transition-colors"><User size={18} strokeWidth={2} /></button>
                    <button className="hover:text-gray-500 transition-colors"><ArrowRightLeft size={18} strokeWidth={2} /></button>
                    <button className="relative hover:text-gray-500 transition-colors">
                        <Target size={18} strokeWidth={2} />
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full" />
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="relative z-10 flex-1 w-full max-w-[90rem] mx-auto px-8 pb-8 flex flex-col lg:flex-row gap-5 overflow-hidden">

                {/* ── LEFT: Question Card ── */}
                <div className="main-card w-full lg:w-[52%] bg-white rounded-[2rem] p-8 shadow-xl flex flex-col justify-center items-center text-center relative overflow-hidden">
                    {/* Top accent line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gray-100 via-gray-300 to-gray-100 opacity-60" />

                    {/* Question badge */}
                    <span className="question-element inline-flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-widest mb-5 bg-gray-50 px-4 py-1.5 rounded-full border border-gray-100 shadow-sm">
                        Question #4
                    </span>

                    {/* Question text */}
                    <h2 className="question-element text-3xl md:text-[2.6rem] font-medium text-gray-800 mb-10 leading-snug max-w-md">
                        Is your player a <span className="text-gray-500">batsman?</span>
                    </h2>

                    {/* Answer Buttons */}
                    <div className="flex flex-col sm:flex-row justify-center gap-3.5 w-full max-w-md">
                        <button className="question-element group flex-1 flex items-center justify-center gap-2.5 bg-white border-2 border-gray-100 text-gray-700 px-6 py-4 rounded-2xl font-semibold hover:bg-gray-50 hover:border-gray-200 hover:shadow-md transition-all duration-300 shadow-sm text-base">
                            <span className="w-7 h-7 rounded-full bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center transition-colors">
                                <Check size={15} className="text-gray-500" strokeWidth={2.5} />
                            </span>
                            Yes
                        </button>

                        <button className="question-element group flex-1 flex items-center justify-center gap-2.5 bg-white border-2 border-gray-100 text-gray-700 px-6 py-4 rounded-2xl font-semibold hover:bg-gray-50 hover:border-gray-200 hover:shadow-md transition-all duration-300 shadow-sm text-base">
                            <span className="w-7 h-7 rounded-full bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center transition-colors">
                                <X size={15} className="text-gray-500" strokeWidth={2.5} />
                            </span>
                            No
                        </button>

                        <button className="question-element group flex-1 flex items-center justify-center gap-2.5 bg-white border-2 border-gray-100 text-gray-700 px-6 py-4 rounded-2xl font-semibold hover:bg-gray-50 hover:border-gray-200 hover:shadow-md transition-all duration-300 shadow-sm text-base">
                            <span className="w-7 h-7 rounded-full bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center transition-colors">
                                <HelpCircle size={15} className="text-gray-500" strokeWidth={2.5} />
                            </span>
                            Maybe
                        </button>
                    </div>

                    {/* Bottom hint */}
                    <p className="question-element text-xs text-gray-300 font-medium mt-8 tracking-wide">
                        Answer to narrow down the prediction
                    </p>
                </div>

                {/* ── RIGHT: Two stacked cards ── */}
                <div className="w-full lg:w-[48%] flex flex-col gap-5 overflow-hidden">

                    {/* Card 1: Past History */}
                    <div className="side-card flex-[1.1] bg-white/95 backdrop-blur-sm rounded-[2rem] p-6 shadow-xl flex flex-col border border-white/50 overflow-hidden">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center">
                                <Activity size={13} className="text-gray-500" />
                            </div>
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Past History</h3>
                        </div>

                        <div className="flex-1 flex flex-col gap-2.5 overflow-y-auto pr-1">
                            {[
                                { q: 'Plays for India?', a: 'Yes' },
                                { q: 'Currently active?', a: 'Yes' },
                                { q: 'Age over 30?', a: 'No' },
                                { q: 'Right-handed batsman?', a: 'Yes' },
                                { q: 'Is a bowler?', a: 'No' },
                            ].map((item, i) => (
                                <div key={i} className="list-item flex items-center justify-between px-4 py-3 bg-gray-50 rounded-xl border border-gray-100/80">
                                    <span className="text-gray-600 font-medium text-sm">{item.q}</span>
                                    <span className={`font-bold text-xs px-3 py-1 rounded-full shadow-sm ${
                                        item.a === 'Yes'
                                            ? 'bg-white text-gray-700 border border-gray-100'
                                            : 'bg-white text-gray-400 border border-gray-100'
                                    }`}>{item.a}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Card 2: Prediction Playlist */}
                    <div className="side-card flex-1 bg-white/95 backdrop-blur-sm rounded-[2rem] p-6 shadow-xl flex flex-col border border-white/50 overflow-hidden">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center">
                                    <TrendingUp size={13} className="text-orange-400" />
                                </div>
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Prediction Playlist</h3>
                            </div>
                            <span className="text-xs text-gray-300 font-medium">Top matches</span>
                        </div>

                        <div className="confidence-element flex flex-col gap-2.5">
                            {/* #1 Prediction */}
                            <div className="list-item relative flex items-center justify-between px-4 py-3 bg-orange-50/60 rounded-xl border border-orange-100/70 overflow-hidden">
                                <div className="absolute left-0 top-0 h-full bg-orange-100/50 rounded-xl" style={{ width: '64%' }} />
                                <div className="relative flex items-center gap-3 z-10">
                                    <div className="w-8 h-8 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-xs font-bold text-orange-500">1</div>
                                    <div className="text-left">
                                        <p className="text-gray-800 font-semibold text-sm leading-tight">Shubman Gill</p>
                                        <p className="text-gray-400 text-xs">Batsman · India</p>
                                    </div>
                                </div>
                                <span className="relative z-10 text-orange-500 font-bold text-sm">64%</span>
                            </div>

                            {/* #2 Prediction */}
                            <div className="list-item relative flex items-center justify-between px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
                                <div className="absolute left-0 top-0 h-full bg-gray-200/40 rounded-xl" style={{ width: '22%' }} />
                                <div className="relative flex items-center gap-3 z-10">
                                    <div className="w-8 h-8 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-xs font-bold text-gray-400">2</div>
                                    <div className="text-left">
                                        <p className="text-gray-600 font-semibold text-sm leading-tight">Ishan Kishan</p>
                                        <p className="text-gray-400 text-xs">WK-Batsman · India</p>
                                    </div>
                                </div>
                                <span className="relative z-10 text-gray-400 font-bold text-sm">22%</span>
                            </div>

                            {/* #3 Prediction */}
                            <div className="list-item relative flex items-center justify-between px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
                                <div className="absolute left-0 top-0 h-full bg-gray-200/40 rounded-xl" style={{ width: '14%' }} />
                                <div className="relative flex items-center gap-3 z-10">
                                    <div className="w-8 h-8 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-xs font-bold text-gray-400">3</div>
                                    <div className="text-left">
                                        <p className="text-gray-600 font-semibold text-sm leading-tight">Ruturaj Gaikwad</p>
                                        <p className="text-gray-400 text-xs">Batsman · India</p>
                                    </div>
                                </div>
                                <span className="relative z-10 text-gray-400 font-bold text-sm">14%</span>
                            </div>
                        </div>

                        {/* Confidence bar */}
                        <div className="mt-4 pt-4 border-t border-gray-100">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">AI Confidence</span>
                                <span className="text-sm font-bold text-gray-700">64%</span>
                            </div>
                            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="progress-fill h-full bg-orange-400 rounded-full" style={{ width: '64%' }} />
                            </div>
                        </div>
                    </div>

                </div>
            </main>

            {/* Footer divider */}
            <div className="absolute bottom-6 left-0 w-full px-10 z-10 hidden md:block">
                <div className="w-full h-[1px] bg-white/20" />
            </div>
        </div>
    );
};

export default GuessingPage;
