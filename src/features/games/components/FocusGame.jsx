import React, { useState } from 'react';

const FocusGame = ({ game, onComplete }) => {
    const [found, setFound] = useState(0);
    const totalTargets = game.data.items.filter(i => i.isTarget).length;

    const handleTap = (item, index) => {
        if (item.found) return;

        if (item.isTarget) {
            item.found = true; // Mutação local rápida para UI
            setFound(prev => prev + 1);
            if (found + 1 >= totalTargets) {
                setTimeout(() => onComplete(50), 500);
            }
        }
    };

    return (
        <div className="h-full flex flex-col">
            <div className="flex justify-between items-center mb-4 bg-red-50 p-4 rounded-xl">
                <span className="text-red-800 font-bold">Encontre:</span>
                <span className="text-4xl">{game.data.targetIcon}</span>
                <span className="text-red-800 font-bold">{found}/{totalTargets}</span>
            </div>

            <div className="grid grid-cols-4 gap-4">
                {game.data.items.map((item, i) => (
                    <button
                        key={i}
                        onClick={(e) => {
                            if (!item.found && item.isTarget) {
                                e.currentTarget.classList.add('opacity-0', 'scale-150');
                                handleTap(item, i);
                            } else if (!item.isTarget) {
                                e.currentTarget.classList.add('shake');
                                setTimeout(() => e.currentTarget.classList.remove('shake'), 500);
                            }
                        }}
                        className="bg-white rounded-xl h-20 text-4xl shadow-sm flex items-center justify-center transition-all active:scale-90"
                    >
                        {item.icon}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default FocusGame;
