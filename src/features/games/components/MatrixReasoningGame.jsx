import React from 'react';
import Button from '../../../components/ui/Button';

const MatrixReasoningGame = ({ game, onComplete }) => {
    return (
        <div className="flex flex-col items-center pt-8 space-y-8">
            <div className="grid grid-cols-2 gap-2 bg-slate-800 p-4 rounded-xl shadow-2xl">
                {game.data.grid.map((item, i) => (
                    <div key={i} className="w-24 h-24 bg-white rounded-lg flex items-center justify-center text-5xl border-4 border-slate-600">
                        {item === '?' ? <span className="text-slate-200">?</span> : item}
                    </div>
                ))}
            </div>
            <h3 className="text-xl font-bold text-slate-800">Qual completa?</h3>
            <div className="flex gap-4">
                {game.data.options.map((opt, i) => (
                    <Button key={i} variant="secondary" onClick={() => opt === game.data.answer ? onComplete(60) : onComplete(0, 'Padrão incorreto!')} className="text-4xl px-8 py-6">
                        {opt}
                    </Button>
                ))}
            </div>
        </div>
    );
};

export default MatrixReasoningGame;
