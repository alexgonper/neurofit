import React from 'react';
import Button from '../../../components/ui/Button';

const NumberPyramidGame = ({ game, onComplete }) => {
    return (
        <div className="flex flex-col items-center pt-8 space-y-2">
            {/* Top */}
            <div className="flex justify-center">
                <div className="w-20 h-20 bg-amber-200 flex items-center justify-center text-3xl font-black text-amber-900 rounded-xl shadow-lg border-b-4 border-amber-300">?</div>
            </div>
            {/* Mid */}
            <div className="flex justify-center gap-1">
                {game.data.mid.map((n, i) => (
                    <div key={i} className="w-20 h-20 bg-amber-100 flex items-center justify-center text-2xl font-bold text-amber-800 rounded-xl border border-amber-200">{n}</div>
                ))}
            </div>
            {/* Base */}
            <div className="flex justify-center gap-1">
                {game.data.base.map((n, i) => (
                    <div key={i} className="w-20 h-20 bg-white flex items-center justify-center text-2xl font-bold text-slate-400 rounded-xl border border-slate-100">{n}</div>
                ))}
            </div>

            <div className="grid grid-cols-4 gap-2 w-full pt-8">
                {game.data.options.map((opt, i) => (
                    <Button key={i} size="small" variant="secondary" onClick={() => opt === game.data.answer ? onComplete(60) : onComplete(0, 'A soma deve bater!')}>{opt}</Button>
                ))}
            </div>
        </div>
    );
};

export default NumberPyramidGame;
