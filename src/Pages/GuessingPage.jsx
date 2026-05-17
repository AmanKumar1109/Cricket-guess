import React, { useRef, useState } from 'react';
import { Search, User, ArrowRightLeft, Target, Check, X, HelpCircle, Activity, TrendingUp, Zap } from 'lucide-react';
import heroBg from '../assets/hero3.jpg';

/* ── 8 hardcoded questions ── */
const QUESTIONS = [
    'Does your player play for India?',
    'Is your player currently active?',
    'Is your player a batsman?',
    'Is your player right-handed?',
    'Is your player under 30 years old?',
    'Has your player played Test cricket?',
    'Does your player keep wickets?',
    'Has your player played in the IPL?',
];

const CONFIDENCE = [30, 40, 52, 60, 68, 74, 80, 90];

const players = [
    { rank: 1, name: 'Shubman Gill', role: 'Batsman · India', pct: 64, primary: true },
    { rank: 2, name: 'Ishan Kishan', role: 'WK-Batsman · India', pct: 22, primary: false },
    { rank: 3, name: 'Ruturaj Gaikwad', role: 'Batsman · India', pct: 14, primary: false },
    { rank: 4, name: 'Yashasvi Jaiswal', role: 'Batsman · India', pct: 8, primary: false },
    { rank: 5, name: 'Shreyas Iyer', role: 'Batsman · India', pct: 5, primary: false },
    { rank: 6, name: 'Sanju Samson', role: 'WK-Batsman · India', pct: 3, primary: false },
    { rank: 7, name: 'KL Rahul', role: 'WK-Batsman · India', pct: 2, primary: false },
];

const answerColor = (a) => {
    if (a === 'Yes') return { bg: 'rgba(16,185,129,0.15)', color: '#10b981', border: '1px solid rgba(16,185,129,0.3)' };
    if (a === 'No') return { bg: 'rgba(239,68,68,0.15)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' };
    return { bg: 'rgba(245,158,11,0.15)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.3)' };
};

/* ── Glassmorphism style helpers ── */
const glass = {
    card: {
        background: 'rgba(255,255,255,0.12)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.22)',
        borderRadius: '1.75rem',
        boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
    },
    cardStrong: {
        background: 'rgba(255,255,255,0.18)',
        backdropFilter: 'blur(32px)',
        WebkitBackdropFilter: 'blur(32px)',
        border: '1px solid rgba(255,255,255,0.28)',
        borderRadius: '1.75rem',
        boxShadow: '0 12px 40px rgba(0,0,0,0.22)',
    },
    nav: {
        background: 'rgba(255,255,255,0.15)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.25)',
        borderRadius: '9999px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
    },
    navLinks: {
        background: 'rgba(255,255,255,0.88)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.5)',
        borderRadius: '9999px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
    },
    conf: {
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.18)',
        borderRadius: '1.25rem',
    },
    badge: {
        background: 'rgba(255,255,255,0.15)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.25)',
        borderRadius: '9999px',
        padding: '0.35rem 1rem',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
    },
    listItem: {
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '0.875rem',
    },
    listItemPrimary: {
        background: 'rgba(251,146,60,0.18)',
        border: '1px solid rgba(251,146,60,0.35)',
        borderRadius: '0.875rem',
    },
};

const GuessingPage = () => {
    const [step, setStep] = useState(0);
    const [history, setHistory] = useState([]);
    const [done, setDone] = useState(false);
    const [animKey, setAnimKey] = useState(0);

    const confidence = CONFIDENCE[Math.min(step, CONFIDENCE.length - 1)];

    const handleAnswer = (answer) => {
        const current = QUESTIONS[step];
        setHistory(prev => [...prev, { q: current, a: answer }]);
        if (step + 1 >= QUESTIONS.length) {
            setDone(true);
        } else {
            setStep(s => s + 1);
            setAnimKey(k => k + 1);
        }
    };

    return (
        <div
            style={{
                backgroundImage: `url(${heroBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                fontFamily: "'Inter', 'Segoe UI', sans-serif",
                width: '100%',
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                position: 'relative',
            }}
        >
            {/* Dark overlay for readability */}
            <div style={{
                position: 'absolute', inset: 0,
                background: 'rgba(0,0,0,0.35)',
                pointerEvents: 'none',
            }} />

            {/* ── NAV ── */}
            <nav style={{
                position: 'relative', zIndex: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '1.25rem 2.5rem',
                flexShrink: 0,
            }}>
                <div style={{
                    color: 'white', fontSize: '1.4rem', fontWeight: 700,
                    letterSpacing: '-0.02em', textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                }}>
                    CricGuess <span style={{ fontWeight: 300, opacity: 0.7 }}>AI</span>
                </div>

                <div style={{ ...glass.navLinks, display: 'flex', alignItems: 'center', gap: '2rem', padding: '0.6rem 2rem' }}>
                    {['Dashboard', 'Leaderboard', 'Matches', 'Rules'].map(l => (
                        <a key={l} href="#" style={{
                            textDecoration: 'none', fontSize: '0.875rem',
                            fontWeight: 500, color: '#374151',
                            transition: 'color 0.2s',
                        }}
                            onMouseEnter={e => e.target.style.color = '#f97316'}
                            onMouseLeave={e => e.target.style.color = '#374151'}
                        >{l}</a>
                    ))}
                </div>

                <div style={{ ...glass.nav, display: 'flex', alignItems: 'center', gap: '1.2rem', padding: '0.6rem 1.4rem' }}>
                    {[Search, User, ArrowRightLeft].map((Icon, i) => (
                        <button key={i} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.85)', display: 'flex', alignItems: 'center' }}>
                            <Icon size={16} />
                        </button>
                    ))}
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.85)', position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <Target size={16} />
                        <span style={{
                            position: 'absolute', top: '-4px', right: '-4px',
                            width: '8px', height: '8px', background: '#f97316',
                            borderRadius: '50%',
                        }} />
                    </button>
                </div>
            </nav>

            {/* ── MAIN ── */}
            <main style={{
                position: 'relative', zIndex: 10,
                flex: 1,
                maxWidth: '90rem', width: '100%', margin: '0 auto',
                padding: '0 2rem 1.5rem',
                display: 'flex', gap: '1.25rem',
                overflow: 'hidden',
            }}>

                {/* ── LEFT: Question Card ── */}
                <div style={{
                    ...glass.cardStrong,
                    width: '52%', display: 'flex', flexDirection: 'column', overflow: 'hidden',
                }}>
                    {/* top accent strip */}
                    <div style={{
                        height: '3px', width: '100%',
                        background: 'linear-gradient(90deg, #f97316, #fbbf24, #f97316)',
                        borderRadius: '1.75rem 1.75rem 0 0',
                        flexShrink: 0,
                    }} />

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1.75rem 2rem', overflow: 'hidden' }}>

                        {/* progress dots */}
                        <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.4rem', flexShrink: 0 }}>
                            {QUESTIONS.map((_, i) => (
                                <div key={i} style={{
                                    height: '5px',
                                    borderRadius: '9999px',
                                    flex: i === step ? 2 : 1,
                                    background: i < step ? '#f97316' : i === step ? 'rgba(249,115,22,0.6)' : 'rgba(255,255,255,0.15)',
                                    transition: 'all 0.4s ease',
                                }} />
                            ))}
                        </div>

                        {/* badge */}
                        <div style={{ ...glass.badge, marginBottom: '1.25rem', alignSelf: 'flex-start', flexShrink: 0 }}>
                            <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.65)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                Question #{step + 1} of {QUESTIONS.length}
                            </span>
                        </div>

                        {/* question text */}
                        {done ? (
                            <div key={`done-${animKey}`} style={{
                                flex: 1, display: 'flex', flexDirection: 'column',
                                alignItems: 'center', justifyContent: 'center', textAlign: 'center',
                            }}>
                                <div style={{
                                    width: '64px', height: '64px', borderRadius: '50%',
                                    background: 'rgba(249,115,22,0.2)', border: '2px solid rgba(249,115,22,0.4)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem',
                                }}>
                                    <Zap size={28} color="#f97316" />
                                </div>
                                <h2 style={{ fontSize: '1.9rem', fontWeight: 700, color: 'white', margin: '0 0 0.5rem' }}>All done!</h2>
                                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', margin: 0 }}>The AI is making its final prediction…</p>
                            </div>
                        ) : (
                            <h2 key={`q-${animKey}`} style={{
                                fontSize: '1.85rem', fontWeight: 600,
                                color: 'white', lineHeight: 1.35,
                                marginBottom: '1.5rem', flex: '0 0 auto',
                                animation: 'fadeSlideUp 0.4s ease forwards',
                            }}>
                                {QUESTIONS[step].split(' ').map((word, i, arr) =>
                                    i === arr.length - 1
                                        ? <span key={i} style={{ color: '#fb923c' }}>{word}</span>
                                        : <span key={i}>{word} </span>
                                )}
                            </h2>
                        )}

                        {/* ── YES / NO / MAYBE buttons ── */}
                        {!done && (
                            <div style={{ display: 'flex', gap: '0.875rem', marginBottom: '1.5rem', flexShrink: 0 }}>

                                {/* YES */}
                                <button
                                    onClick={() => handleAnswer('Yes')}
                                    style={{
                                        flex: 1, borderRadius: '1.25rem', padding: '1.1rem 0.5rem',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
                                        background: 'rgba(16,185,129,0.85)',
                                        border: '1.5px solid rgba(52,211,153,0.7)',
                                        cursor: 'pointer',
                                        boxShadow: '0 4px 20px rgba(16,185,129,0.35), inset 0 1px 0 rgba(255,255,255,0.2)',
                                        transition: 'all 0.2s ease',
                                        backdropFilter: 'blur(8px)',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(16,185,129,0.95)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(16,185,129,0.45), inset 0 1px 0 rgba(255,255,255,0.25)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(16,185,129,0.85)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(16,185,129,0.35), inset 0 1px 0 rgba(255,255,255,0.2)'; }}
                                    onMouseDown={e => { e.currentTarget.style.transform = 'scale(0.96)'; }}
                                    onMouseUp={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                >
                                    <span style={{
                                        width: '42px', height: '42px', borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.22)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    }}>
                                        <Check size={22} strokeWidth={2.5} color="white" />
                                    </span>
                                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'white', letterSpacing: '0.05em' }}>Yes</span>
                                </button>

                                {/* NO */}
                                <button
                                    onClick={() => handleAnswer('No')}
                                    style={{
                                        flex: 1, borderRadius: '1.25rem', padding: '1.1rem 0.5rem',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
                                        background: 'rgba(239,68,68,0.85)',
                                        border: '1.5px solid rgba(252,165,165,0.5)',
                                        cursor: 'pointer',
                                        boxShadow: '0 4px 20px rgba(239,68,68,0.35), inset 0 1px 0 rgba(255,255,255,0.2)',
                                        transition: 'all 0.2s ease',
                                        backdropFilter: 'blur(8px)',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,38,38,0.95)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(239,68,68,0.45), inset 0 1px 0 rgba(255,255,255,0.25)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.85)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(239,68,68,0.35), inset 0 1px 0 rgba(255,255,255,0.2)'; }}
                                    onMouseDown={e => { e.currentTarget.style.transform = 'scale(0.96)'; }}
                                    onMouseUp={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                >
                                    <span style={{
                                        width: '42px', height: '42px', borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.22)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    }}>
                                        <X size={22} strokeWidth={2.5} color="white" />
                                    </span>
                                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'white', letterSpacing: '0.05em' }}>No</span>
                                </button>

                                {/* MAYBE */}
                                <button
                                    onClick={() => handleAnswer('Maybe')}
                                    style={{
                                        flex: 1, borderRadius: '1.25rem', padding: '1.1rem 0.5rem',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
                                        background: 'rgba(245,158,11,0.85)',
                                        border: '1.5px solid rgba(252,211,77,0.6)',
                                        cursor: 'pointer',
                                        boxShadow: '0 4px 20px rgba(245,158,11,0.35), inset 0 1px 0 rgba(255,255,255,0.2)',
                                        transition: 'all 0.2s ease',
                                        backdropFilter: 'blur(8px)',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(217,119,6,0.95)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(245,158,11,0.45), inset 0 1px 0 rgba(255,255,255,0.25)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(245,158,11,0.85)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(245,158,11,0.35), inset 0 1px 0 rgba(255,255,255,0.2)'; }}
                                    onMouseDown={e => { e.currentTarget.style.transform = 'scale(0.96)'; }}
                                    onMouseUp={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                >
                                    <span style={{
                                        width: '42px', height: '42px', borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.22)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    }}>
                                        <HelpCircle size={22} strokeWidth={2.5} color="white" />
                                    </span>
                                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'white', letterSpacing: '0.05em' }}>Maybe</span>
                                </button>
                            </div>
                        )}

                        {/* ── CONFIDENCE ── */}
                        <div style={{ ...glass.conf, padding: '1.25rem', marginTop: 'auto', flexShrink: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <div style={{
                                        width: '28px', height: '28px', borderRadius: '8px',
                                        background: 'rgba(249,115,22,0.2)', border: '1px solid rgba(249,115,22,0.3)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    }}>
                                        <Zap size={14} color="#fb923c" />
                                    </div>
                                    <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                        AI Confidence
                                    </span>
                                </div>
                                <span style={{
                                    fontSize: '0.65rem', fontWeight: 700, padding: '0.25rem 0.75rem',
                                    borderRadius: '9999px',
                                    background: confidence >= 70 ? 'rgba(16,185,129,0.2)' : confidence >= 50 ? 'rgba(245,158,11,0.2)' : 'rgba(239,68,68,0.2)',
                                    color: confidence >= 70 ? '#34d399' : confidence >= 50 ? '#fbbf24' : '#f87171',
                                    border: `1px solid ${confidence >= 70 ? 'rgba(52,211,153,0.3)' : confidence >= 50 ? 'rgba(251,191,36,0.3)' : 'rgba(248,113,113,0.3)'}`,
                                }}>
                                    {confidence >= 70 ? 'High' : confidence >= 50 ? 'Medium' : 'Low'} Confidence
                                </span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.25rem', marginBottom: '0.75rem' }}>
                                <span style={{ fontSize: '3.5rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>
                                    {confidence}
                                </span>
                                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'rgba(255,255,255,0.3)', marginBottom: '0.3rem' }}>%</span>
                                <p style={{ marginLeft: 'auto', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.3rem', maxWidth: '120px', textAlign: 'right', lineHeight: 1.4 }}>
                                    Based on {step} answer{step !== 1 ? 's' : ''} so far
                                </p>
                            </div>

                            <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '9999px', overflow: 'hidden' }}>
                                <div style={{
                                    height: '100%', borderRadius: '9999px',
                                    background: 'linear-gradient(90deg, #f97316, #fbbf24)',
                                    width: `${confidence}%`,
                                    transition: 'width 0.7s cubic-bezier(0.4,0,0.2,1)',
                                    boxShadow: '0 0 12px rgba(251,146,60,0.6)',
                                }} />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.4rem' }}>
                                <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)', fontWeight: 500 }}>Uncertain</span>
                                <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)', fontWeight: 500 }}>Certain</span>
                            </div>
                        </div>

                        <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontWeight: 500, marginTop: '0.875rem', textAlign: 'center', letterSpacing: '0.05em', flexShrink: 0 }}>
                            Answer each question to narrow down the prediction
                        </p>
                    </div>
                </div>

                {/* ── RIGHT: History + Players ── */}
                <div style={{ width: '48%', display: 'flex', flexDirection: 'column', gap: '1.25rem', overflow: 'hidden' }}>

                    {/* Past History */}
                    <div style={{ ...glass.card, flex: '1.1', padding: '1.5rem', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', flexShrink: 0 }}>
                            <div style={{
                                width: '24px', height: '24px', borderRadius: '6px',
                                background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <Activity size={12} color="rgba(255,255,255,0.6)" />
                            </div>
                            <h3 style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.12em', margin: 0 }}>
                                Past History
                            </h3>
                            <span style={{ marginLeft: 'auto', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>{history.length} answered</span>
                        </div>

                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem', overflowY: 'auto', minHeight: 0, paddingRight: '2px' }}>
                            {history.length === 0 && (
                                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', textAlign: 'center', marginTop: '1rem' }}>
                                    No answers yet — start clicking!
                                </p>
                            )}
                            {history.map((item, i) => {
                                const c = answerColor(item.a);
                                return (
                                    <div key={i} style={{
                                        ...glass.listItem,
                                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                        padding: '0.75rem 1rem', flexShrink: 0,
                                    }}>
                                        <span style={{ color: 'rgba(255,255,255,0.8)', fontWeight: 500, fontSize: '0.875rem' }}>{item.q}</span>
                                        <span style={{
                                            fontWeight: 700, fontSize: '0.7rem', padding: '0.25rem 0.75rem',
                                            borderRadius: '9999px', background: c.bg, color: c.color, border: c.border,
                                            flexShrink: 0, marginLeft: '0.75rem',
                                        }}>
                                            {item.a}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Guessed Players */}
                    <div style={{ ...glass.card, flex: 1, padding: '1.5rem', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexShrink: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <div style={{
                                    width: '24px', height: '24px', borderRadius: '6px',
                                    background: 'rgba(249,115,22,0.2)', border: '1px solid rgba(249,115,22,0.3)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <TrendingUp size={12} color="#fb923c" />
                                </div>
                                <h3 style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.12em', margin: 0 }}>
                                    Guessed Players
                                </h3>
                            </div>
                            <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>Top matches</span>
                        </div>

                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem', overflowY: 'auto', minHeight: 0, paddingRight: '2px' }}>
                            {players.map((p) => (
                                <div key={p.rank} style={{
                                    ...(p.primary ? glass.listItemPrimary : glass.listItem),
                                    position: 'relative', display: 'flex', alignItems: 'center',
                                    justifyContent: 'space-between', padding: '0.75rem 1rem',
                                    flexShrink: 0, overflow: 'hidden',
                                }}>
                                    {/* background fill bar */}
                                    <div style={{
                                        position: 'absolute', left: 0, top: 0, height: '100%',
                                        width: `${p.pct}%`,
                                        background: p.primary ? 'rgba(251,146,60,0.12)' : 'rgba(255,255,255,0.04)',
                                        transition: 'width 0.6s ease',
                                    }} />
                                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '0.75rem', zIndex: 1 }}>
                                        <div style={{
                                            width: '32px', height: '32px', borderRadius: '50%',
                                            background: p.primary ? 'rgba(249,115,22,0.25)' : 'rgba(255,255,255,0.08)',
                                            border: `1px solid ${p.primary ? 'rgba(249,115,22,0.4)' : 'rgba(255,255,255,0.15)'}`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: '0.75rem', fontWeight: 700,
                                            color: p.primary ? '#fb923c' : 'rgba(255,255,255,0.5)',
                                        }}>
                                            {p.rank}
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: 600, fontSize: '0.875rem', color: p.primary ? 'white' : 'rgba(255,255,255,0.75)', margin: 0, lineHeight: 1.2 }}>{p.name}</p>
                                            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.7rem', margin: 0 }}>{p.role}</p>
                                        </div>
                                    </div>
                                    <span style={{
                                        position: 'relative', zIndex: 1,
                                        fontWeight: 700, fontSize: '0.875rem',
                                        color: p.primary ? '#fb923c' : 'rgba(255,255,255,0.4)',
                                    }}>
                                        {p.pct}%
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <style>{`
                @keyframes fadeSlideUp {
                    from { opacity: 0; transform: translateY(16px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                ::-webkit-scrollbar { width: 4px; }
                ::-webkit-scrollbar-track { background: transparent; }
                ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 9999px; }
                ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.25); }
            `}</style>
        </div>
    );
};

export default GuessingPage;