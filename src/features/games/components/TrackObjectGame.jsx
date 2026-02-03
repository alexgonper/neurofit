import React, { useState, useEffect } from 'react';
import { shuffle } from '../../../utils/arrayUtils';

const TrackObjectGame = ({ game, onComplete }) => {
    const [phase, setPhase] = useState('show'); // show, shuffle, pick
    const [pos, setPos] = useState([0, 1, 2]); // box positions
    const [targetIdx, setTargetIdx] = useState(1); // where star is initially (middle)

    useEffect(() => {
        // Sequence
        setTimeout(() => {
            setPhase('shuffle');
            let moves = 5;
            const interval = setInterval(() => {
                setPos(prev => shuffle([...prev]));
                moves--;
                if (moves <= 0) {
                    clearInterval(interval);
                    setPhase('pick');
                }
            }, game.data.speed);
        }, 1500);
    }, [game.data.speed]);

    const handlePick = (originalIndex) => {
        if (phase !== 'pick') return;
        if (originalIndex === targetIdx) onComplete(100);
        else onComplete(0, 'Estava na outra caixa!');
    };

    return (
        <div className="flex justify-center gap-4 pt-20 h-64 relative">
            {[0, 1, 2].map((originalIndex) => {
                const currentVisualPos = pos.indexOf(originalIndex);
                const screenPos = currentVisualPos * 110; // spacing

                return (
                    <div key={originalIndex}
                        className="absolute top-0 transition-all duration-500 ease-in-out"
                        style={{ left: `calc(50% - 160px + ${screenPos}px)` }}
                    >
                        <button
                            onClick={() => handlePick(originalIndex)}
                            className="w-24 h-24 bg-emerald-600 rounded-xl shadow-xl flex items-center justify-center text-4xl border-b-8 border-emerald-800 active:translate-y-2 active:border-b-0"
                        >
                            {phase === 'show' && originalIndex === targetIdx ? '⭐' : '📦'}
                        </button>
                    </div>
                )
            })}
            <div className="absolute bottom-0 text-slate-400 font-bold">
                {phase === 'show' && 'MEMORIZE A ESTRELA'}
                {phase === 'shuffle' && 'ACOMPANHE...'}
                {phase === 'pick' && 'ONDE ESTÁ?'}
            </div>
        </div>
    );
};

export default TrackObjectGame;
