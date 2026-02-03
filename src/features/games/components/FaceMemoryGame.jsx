import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import { shuffle } from '../../../utils/arrayUtils';
import { toTitleCase } from '../../../utils/stringUtils';

const FaceMemoryGame = ({ game, onComplete }) => {
    const [phase, setPhase] = useState('memorize');
    const [options, setOptions] = useState([]);

    useEffect(() => {
        if (phase === 'recall') {
            const candidates = [
                { name: 'Carlos', gender: 'm' },
                { name: 'Maria', gender: 'f' },
                { name: 'João', gender: 'm' },
                { name: 'Ana', gender: 'f' },
                { name: 'José', gender: 'm' },
                { name: 'Tereza', gender: 'f' },
                { name: 'Pedro', gender: 'm' },
                { name: 'Paula', gender: 'f' }
            ];
            const others = shuffle(candidates.filter(n => n.name !== game.data.name))
                .slice(0, 3)
                .map(p => p.name);
            setOptions(shuffle([game.data.name, ...others]));
        }
    }, [phase, game.data.name]);

    if (phase === 'memorize') {
        return (
            <div className="text-center pt-10 space-y-8">
                <div className="text-9xl bg-white w-48 h-48 flex items-center justify-center rounded-full mx-auto shadow-xl border-8 border-pink-50 animate-in zoom-in duration-500">
                    {game.data.photo || game.data.icon || '👤'}
                </div>
                <h2 className="text-4xl font-black text-slate-800">
                    {game.data.gender === 'm' ? 'Este é o' : 'Esta é a'} {game.data.name}
                </h2>
                <Button size="large" onClick={() => setPhase('recall')}>Pronto</Button>
            </div>
        );
    }

    return (
        <div className="text-center pt-10 space-y-8">
            <div className="text-9xl bg-white w-48 h-48 flex items-center justify-center rounded-full mx-auto shadow-xl border-8 border-pink-50">
                {game.data.photo || game.data.icon || '👤'}
            </div>
            <h2 className="text-3xl font-black text-slate-800">Qual o nome {game.data.gender === 'm' ? 'dele' : 'dela'}?</h2>
            <div className="grid gap-4 w-full">
                {options.map((opt, i) => (
                    <Button key={i} size="large" variant="secondary" onClick={() => opt === game.data.name ? onComplete(60) : onComplete(0, 'Ops! O nome era ' + game.data.name)}>
                        {toTitleCase(opt)}
                    </Button>
                ))}
            </div>
        </div>
    );
};

export default FaceMemoryGame;
