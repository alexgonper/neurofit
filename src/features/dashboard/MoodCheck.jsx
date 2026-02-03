import React from 'react';
import { Smile, Meh, Frown } from 'lucide-react';

const MoodCheck = ({ onSelectMood }) => {
    return (
        <div className="h-screen bg-slate-50 flex flex-col items-center justify-center p-6 bg-slate-50/50">
            <div className="max-w-md w-full space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">
                <header className="text-center mb-4">
                    <h2 className="text-2xl font-black text-slate-500">Como você está se sentindo agora?</h2>
                </header>

                <div className="space-y-6">
                    {/* Muito Bem */}
                    <button
                        onClick={() => onSelectMood('good')}
                        className="w-full flex items-center justify-center gap-6 py-8 px-6 bg-[#00A843] text-white rounded-[2rem] font-bold text-2xl shadow-[0_8px_0_0_#008033] active:shadow-none active:translate-y-1 transition-all"
                    >
                        <div className="w-14 h-14 rounded-full border-4 border-white flex items-center justify-center">
                            <Smile size={36} strokeWidth={2.5} />
                        </div>
                        Muito Bem
                    </button>

                    {/* Mais ou Menos */}
                    <button
                        onClick={() => onSelectMood('meh')}
                        className="w-full flex items-center justify-center gap-6 py-8 px-6 bg-[#FFC700] text-[#001B3D] rounded-[2rem] font-bold text-2xl shadow-[0_8px_0_0_#D4A600] active:shadow-none active:translate-y-1 transition-all"
                    >
                        <div className="w-14 h-14 rounded-full border-4 border-[#001B3D] flex items-center justify-center">
                            <Meh size={36} strokeWidth={2.5} />
                        </div>
                        Mais ou Menos
                    </button>

                    {/* Cansado */}
                    <button
                        onClick={() => onSelectMood('tired')}
                        className="w-full flex items-center justify-center gap-6 py-8 px-6 bg-[#FFE5E5] text-[#A80000] rounded-[2rem] font-bold text-2xl shadow-[0_8px_0_0_#FFD1D1] active:shadow-none active:translate-y-1 transition-all"
                    >
                        <div className="w-14 h-14 rounded-full border-4 border-[#A80000] flex items-center justify-center">
                            <Frown size={36} strokeWidth={2.5} />
                        </div>
                        Cansado
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MoodCheck;
