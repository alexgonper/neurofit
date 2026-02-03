import React, { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import Button from '../../../components/ui/Button';
import { shuffle } from '../../../utils/arrayUtils';
import { toTitleCase } from '../../../utils/stringUtils';

const MemoryGame = ({ game, onComplete }) => {
    const [phase, setPhase] = useState('memorize'); // memorize, recall
    const [selected, setSelected] = useState([]);
    const [options, setOptions] = useState([]);

    useEffect(() => {
        if (phase === 'recall') {
            // Options already prepared by gameEngine
            const dist = game.data.distractors || ['ERRO', 'ERRO', 'ERRO'];
            const recallPool = [...game.data.items, ...dist];
            setOptions(shuffle(recallPool)); // Shuffle only when entering recall phase?? 
            // Better to shuffle once.
        }
    }, [phase, game.data.items, game.data.distractors]);

    const handleToggle = (item) => {
        if (!selected.includes(item)) {
            const newSel = [...selected, item];
            setSelected(newSel);
            const allCorrect = game.data.items.every(i => newSel.includes(i));
            if (allCorrect && newSel.length === game.data.items.length) {
                setTimeout(() => onComplete(100), 500);
            } else if (!game.data.items.includes(item)) {
                onComplete(0, "Ops, esse não estava na lista!");
                setSelected(selected.filter(s => s !== item));
            }
        }
    };

    if (phase === 'memorize') {
        return (
            <div className="flex flex-col items-center space-y-6 pt-4">
                <div className="grid grid-cols-1 gap-4 w-full">
                    {game.data.items.map((item, i) => (
                        <div key={i} className="bg-emerald-50 text-emerald-900 border-2 border-emerald-200 p-4 rounded-xl text-center text-2xl font-bold">
                            {toTitleCase(item)}
                        </div>
                    ))}
                </div>
                <Button size="large" variant="success" onClick={() => setPhase('recall')}>Pronto</Button>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            <h2 className="text-3xl text-center mb-6 font-black text-slate-800">SELECIONE OS {game.data.items.length} ITENS:</h2>
            <div className="grid grid-cols-2 gap-3 pb-20">
                {options.map((opt, i) => (
                    <button
                        key={i}
                        onClick={() => handleToggle(opt)}
                        disabled={selected.includes(opt)}
                        className={`p-4 rounded-xl font-bold text-lg border-2 ${selected.includes(opt) ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-200'}`}
                    >
                        {selected.includes(opt) && <CheckCircle className="inline mr-2" size={16} />}
                        {toTitleCase(opt)}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default MemoryGame;
