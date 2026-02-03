import React from 'react';
import Button from '../../../components/ui/Button';

const SymbolMathGame = ({ game, onComplete }) => {
    return (
        <div className="flex flex-col items-center pt-6 space-y-6">
            <div className="flex gap-8 text-2xl bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                {game.data.items.map((item, i) => (
                    <div key={i} className="flex flex-col items-center">
                        <span className="text-4xl mb-2">{item.i}</span>
                        <span className="font-black text-slate-500">= {item.v}</span>
                    </div>
                ))}
            </div>
            <div className="text-5xl font-black text-slate-800 bg-indigo-50 px-8 py-4 rounded-2xl">
                {game.data.items[0].i} + {game.data.items[1].i} = ?
            </div>
            <div className="grid grid-cols-2 gap-4 w-full">
                {game.data.options.map((opt, i) => (
                    <Button key={i} variant="secondary" onClick={() => opt === game.data.answer ? onComplete(50) : onComplete(0, 'Calculadora quebrada?')}>{opt}</Button>
                ))}
            </div>
        </div>
    );
};

export default SymbolMathGame;
