import React, { useState, useEffect } from 'react';

const SimonGame = ({ game, onComplete }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [userSeq, setUserSeq] = useState([]);
    const [activeColor, setActiveColor] = useState(null);

    const colors = {
        red: 'bg-red-500', blue: 'bg-blue-500', green: 'bg-green-500', yellow: 'bg-yellow-400'
    };

    useEffect(() => {
        playSequence();
    }, []);

    const playSequence = async () => {
        setIsPlaying(true);
        setUserSeq([]);
        await new Promise(r => setTimeout(r, 1000));

        for (let c of game.data.sequence) {
            setActiveColor(c);
            await new Promise(r => setTimeout(r, 600));
            setActiveColor(null);
            await new Promise(r => setTimeout(r, 300));
        }
        setIsPlaying(false);
    };

    const handleClick = (color) => {
        if (isPlaying) return;

        // Visual feedback instantâneo
        setActiveColor(color);
        setTimeout(() => setActiveColor(null), 200);

        const nextIdx = userSeq.length;
        if (game.data.sequence[nextIdx] === color) {
            const newSeq = [...userSeq, color];
            setUserSeq(newSeq);
            if (newSeq.length === game.data.sequence.length) {
                setTimeout(() => onComplete(100), 500);
            }
        } else {
            onComplete(0, 'Sequência incorreta!');
        }
    };

    return (
        <div className="flex flex-col items-center pt-8">
            {isPlaying && <div className="mb-4 text-xl font-bold text-slate-500 animate-pulse">MEMORIZE...</div>}
            {!isPlaying && <div className="mb-4 text-xl font-bold text-slate-500">SUA VEZ!</div>}

            <div className="grid grid-cols-2 gap-4">
                {Object.keys(colors).map(c => (
                    <button key={c}
                        onClick={() => handleClick(c)}
                        className={`w-36 h-36 rounded-2xl shadow-lg transition-all active:scale-95 duration-100
               ${colors[c]} ${activeColor === c ? 'brightness-125 scale-105 shadow-xl ring-4 ring-white' : 'opacity-90'}
             `}
                    />
                ))}
            </div>
        </div>
    );
};

export default SimonGame;
