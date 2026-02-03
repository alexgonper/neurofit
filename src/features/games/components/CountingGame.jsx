import React, { useState } from 'react';
import Button from '../../../components/ui/Button';

const CountingGame = ({ game, onComplete }) => {
    const [grid] = useState(() => {
        const items = Array(12).fill(null).map(() => Math.random() > 0.6 ? game.data.target : '⚪');
        // Forçar contagem correta
        let current = items.filter(i => i === game.data.target).length;
        while (current < game.data.count) {
            const idx = Math.floor(Math.random() * items.length);
            if (items[idx] === '⚪') { items[idx] = game.data.target; current++; }
        }
        while (current > game.data.count) {
            const idx = Math.floor(Math.random() * items.length);
            if (items[idx] === game.data.target) { items[idx] = '⚪'; current--; }
        }
        return items;
    });

    return (
        <div className="space-y-8 pt-4">
            <div className="grid grid-cols-4 gap-4 p-6 bg-yellow-50 rounded-3xl">
                {grid.map((icon, i) => (
                    <div key={i} className="text-4xl aspect-square flex items-center justify-center bg-white rounded-xl shadow-sm">{icon}</div>
                ))}
            </div>
            <div className="grid grid-cols-3 gap-3">
                {[game.data.count - 1, game.data.count, game.data.count + 1].map(n => (
                    <Button key={n} size="large" variant="secondary" onClick={() => n === game.data.count ? onComplete(50) : onComplete(0, 'Contagem incorreta!')}>
                        {n}
                    </Button>
                ))}
            </div>
        </div>
    );
};

export default CountingGame;
