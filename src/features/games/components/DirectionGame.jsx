import React from 'react';
import { ArrowUp, ArrowDown, ArrowRight } from 'lucide-react';

const DirectionGame = ({ game, onComplete }) => {
    const { targetDir } = game.data;

    return (
        <div className="text-center space-y-10 pt-10">
            <div className="grid grid-cols-2 gap-8 max-w-xs mx-auto">
                {['Cima', 'Baixo', 'Esquerda', 'Direita'].map(dir => {
                    const Icon = dir === 'Cima' ? ArrowUp : dir === 'Baixo' ? ArrowDown : ArrowRight;
                    const rotation = dir === 'Esquerda' ? 'rotate-180' : dir === 'Direita' ? 'rotate-0' : '';
                    return (
                        <button key={dir} onClick={() => dir === targetDir ? onComplete(40) : onComplete(0, 'Direção errada!')}
                            className="bg-white p-6 rounded-3xl shadow-xl border-4 border-slate-100 flex items-center justify-center active:scale-90 transition-all">
                            <Icon size={48} className={`text-slate-800 ${rotation}`} />
                        </button>
                    )
                })}
            </div>
        </div>
    );
};

export default DirectionGame;
