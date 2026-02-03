import React, { useState } from 'react';

const SpeedNumbersGame = ({ game, onComplete }) => {
    const [next, setNext] = useState(1);
    const [startTime] = useState(Date.now());

    const handleTap = (n) => {
        if (n === next) {
            if (n === game.data.max) {
                const time = (Date.now() - startTime) / 1000;
                onComplete(100 + Math.max(0, Math.floor(20 - time))); // Bonus for speed
            } else {
                setNext(n + 1);
            }
        }
    };

    return (
        <div className="pt-2">
            <div className="grid grid-cols-4 gap-3">
                {game.data.nums.map(n => (
                    <button key={n}
                        className={`h-20 rounded-xl text-2xl font-black shadow-sm transition-all active:scale-90
                   ${n < next ? 'bg-slate-100 text-slate-300' : 'bg-white text-slate-800 border-2 border-slate-200'}
                `}
                        onClick={() => handleTap(n)}
                        disabled={n < next}
                    >
                        {n}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SpeedNumbersGame;
