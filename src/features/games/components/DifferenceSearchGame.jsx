import React, { useState, useEffect } from 'react';
import {
    CheckCircle2, AlertCircle, Apple, Banana,
    Grape, Fish, Cat, Dog, Star, Triangle,
    Square, Circle, Heart, Moon, Sun,
    Cloud, Zap, Ghost, Eye, Crown
} from 'lucide-react';
import { shuffle } from '../../../utils/arrayUtils';

const ICON_POOL = [
    Apple, Banana, Grape, Fish, Cat, Dog,
    Star, Triangle, Square, Circle, Heart,
    Moon, Sun, Cloud, Zap, Ghost, Eye, Crown
];

const COLORS = [
    'text-red-500', 'text-blue-500', 'text-green-500',
    'text-yellow-500', 'text-purple-500', 'text-pink-500',
    'text-orange-500', 'text-teal-500'
];

const DifferenceSearchGame = ({ game, onComplete }) => {
    const { gridSize, numDifferences, data } = game.choices || game.data;
    const [originalGrid, setOriginalGrid] = useState([]);
    const [modifiedGrid, setModifiedGrid] = useState([]);
    const [foundIndices, setFoundIndices] = useState([]);
    const [mistakeIdx, setMistakeIdx] = useState(null);

    useEffect(() => {
        const totalCells = gridSize * gridSize;
        const newOriginal = [];

        // 1. Generate Original Grid
        for (let i = 0; i < totalCells; i++) {
            newOriginal.push({
                iconIdx: Math.floor(Math.random() * ICON_POOL.length),
                colorIdx: Math.floor(Math.random() * COLORS.length),
                rotation: [0, 90, 180, 270][Math.floor(Math.random() * 4)]
            });
        }

        // 2. Generate Modified Grid (Copy original)
        const newModified = JSON.parse(JSON.stringify(newOriginal));

        // 3. Select indices to change
        const indices = Array.from({ length: totalCells }, (_, i) => i);
        const targetIndices = shuffle(indices).slice(0, numDifferences);

        targetIndices.forEach(idx => {
            const changeType = Math.floor(Math.random() * 3); // 0: icon, 1: color, 2: rotation

            if (changeType === 0) {
                // Change Icon
                let newIconIdx;
                do { newIconIdx = Math.floor(Math.random() * ICON_POOL.length); }
                while (newIconIdx === newOriginal[idx].iconIdx);
                newModified[idx].iconIdx = newIconIdx;
            } else if (changeType === 1) {
                // Change Color
                let newColorIdx;
                do { newColorIdx = Math.floor(Math.random() * COLORS.length); }
                while (newColorIdx === newOriginal[idx].colorIdx);
                newModified[idx].colorIdx = newColorIdx;
            } else {
                // Change Rotation
                let newRot;
                do { newRot = [0, 90, 180, 270][Math.floor(Math.random() * 4)]; }
                while (newRot === newOriginal[idx].rotation);
                newModified[idx].rotation = newRot;
            }
            newModified[idx].isDifferent = true;
        });

        setOriginalGrid(newOriginal);
        setModifiedGrid(newModified);
        setDiffIndices(targetIndices);
    }, [gridSize, numDifferences]);

    const [diffIndices, setDiffIndices] = useState([]);

    const handleTileClick = (idx) => {
        if (foundIndices.includes(idx)) return;

        if (modifiedGrid[idx].isDifferent) {
            const newFound = [...foundIndices, idx];
            setFoundIndices(newFound);

            if (newFound.length === numDifferences) {
                setTimeout(() => onComplete(100), 1000);
            }
        } else {
            setMistakeIdx(idx);
            setTimeout(() => setMistakeIdx(null), 500);
        }
    };

    const renderGrid = (grid, isRightSide) => (
        <div
            className="grid gap-2 bg-white/50 p-2 rounded-2xl border-2 border-slate-100"
            style={{
                gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
                width: '100%',
                aspectRatio: '1/1'
            }}
        >
            {grid.map((cell, idx) => {
                const Icon = ICON_POOL[cell.iconIdx];
                const isFound = foundIndices.includes(idx) && isRightSide;
                const isMistake = mistakeIdx === idx && isRightSide;

                return (
                    <button
                        key={idx}
                        disabled={!isRightSide || isFound}
                        onClick={() => handleTileClick(idx)}
                        className={`relative aspect-square flex items-center justify-center rounded-xl transition-all border-b-2
                            ${!isRightSide ? 'cursor-default border-slate-200 bg-white' : ''}
                            ${isRightSide && !isFound ? 'bg-white border-slate-200 hover:bg-slate-50 active:translate-y-0.5 active:border-b-0' : ''}
                            ${isFound ? 'bg-emerald-50 border-emerald-200 shadow-inner' : ''}
                            ${isMistake ? 'bg-rose-50 border-rose-200 animate-shake' : ''}
                        `}
                    >
                        <Icon
                            className={`w-6 h-6 ${COLORS[cell.colorIdx]} transition-transform duration-300`}
                            style={{ transform: `rotate(${cell.rotation}deg)` }}
                        />
                        {isFound && (
                            <div className="absolute inset-0 border-2 border-emerald-400 rounded-xl flex items-center justify-center bg-emerald-400/10 animate-in zoom-in-50">
                                <CheckCircle2 className="w-8 h-8 text-emerald-500 opacity-40" />
                            </div>
                        )}
                        {isMistake && (
                            <div className="absolute inset-0 border-2 border-rose-400 rounded-xl flex items-center justify-center bg-rose-400/10">
                                <AlertCircle className="w-8 h-8 text-rose-500 opacity-40" />
                            </div>
                        )}
                    </button>
                );
            })}
        </div>
    );

    const remaining = numDifferences - foundIndices.length;

    return (
        <div className="flex flex-col gap-6 w-full max-w-sm mx-auto">
            <div className="flex justify-between items-center bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Diferenças</span>
                    <span className="text-xl font-black text-slate-700">{foundIndices.length} / {numDifferences}</span>
                </div>
                {remaining > 0 ? (
                    <div className="bg-blue-50 px-4 py-2 rounded-xl text-blue-600 font-bold text-sm animate-pulse">
                        ENCONTRE OS ERROS
                    </div>
                ) : (
                    <div className="bg-emerald-50 px-4 py-2 rounded-xl text-emerald-600 font-bold text-sm flex items-center gap-2 animate-bounce">
                        <CheckCircle2 className="w-4 h-4" />
                        EXCELENTE!
                    </div>
                )}
            </div>

            <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <span className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">Original</span>
                    {renderGrid(originalGrid, false)}
                </div>

                <div className="flex flex-col gap-2">
                    <span className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">Encontre as Diferenças aqui</span>
                    {renderGrid(modifiedGrid, true)}
                </div>
            </div>

            <p className="text-center text-xs text-slate-400 font-medium px-4">
                Dica: Olhe atentamente para as cores, as direções e os ícones em cada posição.
            </p>
        </div>
    );
};

export default DifferenceSearchGame;
