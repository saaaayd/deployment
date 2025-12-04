import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import axios from 'axios';

export default function Confession() {
    const [step, setStep] = useState(0);
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState(false);
    const [yesScale, setYesScale] = useState(1);
    const [noStyle, setNoStyle] = useState({});

    const questions = [
        "How was your day?",
        "Did you eat well today?",
        "Did you think of me?",
        "Are you ready for a surprise?"
    ];

    const startSurvey = () => {
        if (!email || !email.includes('@')) {
            setEmailError(true);
            return;
        }
        setEmailError(false);
        setStep(1);
    };

    const nextStep = () => {
        setStep(step + 1);
    };

    const moveNo = () => {
        setYesScale(prev => prev + 0.2);

        const maxTop = 300;
        const maxLeft = 300;
        const randomTop = Math.random() * maxTop - 150;
        const randomLeft = Math.random() * maxLeft - 150;

        setNoStyle({
            position: 'absolute',
            top: `${randomTop}px`,
            left: `${randomLeft}px`,
            transition: 'all 0.2s ease'
        });
    };

    const sayYes = () => {
        setStep(6);
        sendInvitation();
    };

    const sendInvitation = async () => {
        try {
            await axios.post(route('confession.send'), { email });
            console.log('Invitation sent!');
        } catch (error) {
            console.error('Error sending invitation:', error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-200 to-purple-200 font-sans">
            <Head title="A Special Question" />

            <div className="w-full max-w-md p-8 bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl text-center relative transition-all duration-500">

                {/* Step 0: Welcome & Email */}
                {step === 0 && (
                    <div className="animate-fade-in">
                        <h1 className="text-4xl font-bold text-pink-600 mb-6 animate-bounce">Hello Beautiful! 💖</h1>
                        <p className="text-gray-700 mb-8 text-lg">I have a few questions for you today...</p>

                        <div className="mb-6 text-left">
                            <label className="block text-sm font-bold text-purple-700 mb-2">First, what's your email?</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your.email@gmail.com"
                                className="w-full px-5 py-3 rounded-xl border-2 border-pink-300 focus:border-purple-500 focus:outline-none transition-colors text-lg"
                            />
                            {emailError && <p className="text-red-500 text-sm mt-2 font-medium">Please enter a valid email.</p>}
                        </div>

                        <button
                            onClick={startSurvey}
                            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-10 py-4 rounded-full font-bold text-xl shadow-lg hover:scale-105 transition-transform"
                        >
                            Let's Start! ✨
                        </button>
                    </div>
                )}

                {/* Survey Steps 1-4 */}
                {step >= 1 && step <= 4 && (
                    <div className="animate-fade-in">
                        <h2 className="text-3xl font-bold text-purple-700 mb-8">{questions[step - 1]}</h2>
                        <div className="space-y-4">
                            <button onClick={nextStep} className="w-full block bg-pink-100 text-pink-700 py-4 rounded-2xl hover:bg-pink-200 transition-colors font-bold text-lg">
                                It was great! 😊
                            </button>
                            <button onClick={nextStep} className="w-full block bg-purple-100 text-purple-700 py-4 rounded-2xl hover:bg-purple-200 transition-colors font-bold text-lg">
                                A bit tired 😴
                            </button>
                            <button onClick={nextStep} className="w-full block bg-gray-100 text-gray-700 py-4 rounded-2xl hover:bg-gray-200 transition-colors font-bold text-lg">
                                Just okay 😐
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 5: The Big Question */}
                {step === 5 && (
                    <div className="relative h-96 flex flex-col items-center justify-center animate-fade-in">
                        <h1 className="text-5xl font-extrabold text-pink-600 mb-12 animate-pulse drop-shadow-sm">Do you love me? 🥺</h1>

                        <div className="flex items-center justify-center gap-6 w-full relative">
                            <button
                                onClick={sayYes}
                                style={{ transform: `scale(${yesScale})` }}
                                className="bg-green-500 text-white px-8 py-4 rounded-full font-bold text-xl shadow-xl transition-all duration-300 z-10 hover:bg-green-600"
                            >
                                YES! 😍
                            </button>

                            <button
                                onMouseEnter={moveNo}
                                onClick={moveNo}
                                style={noStyle}
                                className="bg-red-500 text-white px-8 py-4 rounded-full font-bold text-xl shadow-xl transition-all duration-200 hover:bg-red-600"
                            >
                                No 😢
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 6: Celebration */}
                {step === 6 && (
                    <div className="animate-scale-in">
                        <h1 className="text-5xl font-bold text-pink-600 mb-6 animate-bounce">YAY!!! 🎉❤️</h1>
                        <p className="text-2xl text-purple-700 mb-8 font-medium">I knew it! You've made me the happiest person alive!</p>
                        <p className="text-gray-600 mb-10 text-lg">Check your email for a special message from me! 💌</p>
                        <div className="text-8xl animate-pulse">🏕️🔥👩‍❤️‍👨</div>
                    </div>
                )}
            </div>
        </div>
    );
}
