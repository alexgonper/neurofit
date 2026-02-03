import React, { useState, useEffect } from 'react';

const SpatialGame = ({ game, onComplete }) => {
    const [phase, setPhase] = useState('watch'); // watch, recall
    const [userPattern, setUserPattern] = useState([]);
    const [showTarget, setShowTarget] = useState(false);

    useEffect(() => {
        if (phase === 'watch') {
            setTimeout(() => setShowTarget(true), 500);
            setTimeout(() => {
                setShowTarget(false);
                setPhase('recall');
            }, 2500); // 2 segundos para ver
        }
    }, [phase]);

    const handleCellClick = (idx) => {
        if (phase !== 'recall') return;

        if (game.data.targets.includes(idx)) {
            if (!userPattern.includes(idx)) {
                const newUser = [...userPattern, idx];
                setUserPattern(newUser);
                if (newUser.length === game.data.targets.length) {
                    setTimeout(() => onComplete(60), 500);
                }
            }
        } else {
            onComplete(0, "Aqui não tinha nada!");
        }
    };

    return (
        <div className="flex flex-col items-center pt-4">
            {phase === 'recall' && (
                <h3 className="mb-8 text-3xl font-black text-slate-800 text-center">
                    REPITA O PADRÃO
                </h3>
            )}

            <div
                className="grid gap-4 bg-slate-200 p-4 rounded-2xl"
                style={{ gridTemplateColumns: `repeat(${game.data.gridSize}, 1fr)` }}
            >
                {Array.from({ length: game.data.gridSize * game.data.gridSize }).map((_, i) => {
                    let isActive = false;
                    if (phase === 'watch' && showTarget && game.data.targets.includes(i)) isActive = true;
                    if (phase === 'recall' && userPattern.includes(i)) isActive = true;

                    return (
                        <div
                            key={i}
                            onClick={() => handleCellClick(i)}
                            className={`w-16 h-16 rounded-xl transition-all duration-300 transform
                                ${isActive ? 'bg-indigo-500 scale-105 shadow-lg shadow-indigo-500/50' : 'bg-white shadow-sm'}
                            `}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default SpatialGame;
