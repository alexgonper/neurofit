import React, { useState } from 'react';
import Button from '../../../components/ui/Button';

const OrderingGame = ({ game, onComplete }) => {
    const [selected, setSelected] = useState([]);

    const handleSelect = (num) => {
        const nextNeeded = game.data.correct[selected.length];
        if (num === nextNeeded) {
            const newSel = [...selected, num];
            setSelected(newSel);
            if (newSel.length === game.data.numbers.length) {
                setTimeout(() => onComplete(50), 500);
            }
        } else {
            onComplete(0, 'Ops! Procure o menor número disponível.');
        }
    };

    return (
        <div className="flex flex-col space-y-4 pt-4">
            <div className="flex gap-2 min-h-[80px] justify-center bg-cyan-50 p-4 rounded-2xl mb-8">
                {selected.map((n, i) => (
                    <div key={i} className="w-12 h-12 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold text-xl animate-in zoom-in">{n}</div>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
                {game.data.numbers.map((n, i) => (
                    <Button
                        key={i}
                        variant="secondary"
                        disabled={selected.includes(n)}
                        className={selected.includes(n) ? 'opacity-0' : ''}
                        onClick={() => handleSelect(n)}
                    >
                        {n}
                    </Button>
                ))}
            </div>
        </div>
    );
};

export default OrderingGame;
