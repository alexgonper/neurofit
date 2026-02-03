import React, { useState } from 'react';

const MemoryGridGame = ({ game, onComplete }) => {
    const [flipped, setFlipped] = useState([]); // indexes
    const [matched, setMatched] = useState([]); // indexes

    const handleCardClick = (i) => {
        if (flipped.length >= 2 || flipped.includes(i) || matched.includes(i)) return;
        const newFlipped = [...flipped, i];
        setFlipped(newFlipped);

        if (newFlipped.length === 2) {
            const [first, second] = newFlipped;
            if (game.data.cards[first] === game.data.cards[second]) {
                setMatched(prev => [...prev, first, second]);
                setFlipped([]);
                if (matched.length + 2 === game.data.cards.length) {
                    setTimeout(() => onComplete(100), 500);
                }
            } else {
                setTimeout(() => setFlipped([]), 1000);
            }
        }
    };

    return (
        <div className="grid grid-cols-4 gap-3 pt-4">
            {game.data.cards.map((card, i) => {
                const isOpen = flipped.includes(i) || matched.includes(i);
                return (
                    <button key={i} onClick={() => handleCardClick(i)}
                        className={`aspect-square text-4xl rounded-xl shadow-md transition-all duration-300 transform perspective-1000 ${isOpen ? 'bg-white rotate-y-180' : 'bg-emerald-500'}`}>
                        {isOpen ? card : ''}
                    </button>
                )
            })}
        </div>
    );
};

export default MemoryGridGame;
