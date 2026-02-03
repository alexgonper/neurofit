import React, { useState, useEffect } from 'react';
import { CheckCircle2, HelpCircle } from 'lucide-react';

const CrosswordGame = ({ game, onComplete }) => {
    const { grid: initialGrid, words, gridSize } = game.data;
    const [userGrid, setUserGrid] = useState([]);
    const [selectedCell, setSelectedCell] = useState(null);
    const [status, setStatus] = useState({}); // { wordIndex: 'correct' | 'editing' }

    useEffect(() => {
        // Initialize user grid with null for black cells and empty string for editable cells
        const newGrid = Array(gridSize).fill(0).map(() => Array(gridSize).fill(null));
        words.forEach(w => {
            for (let i = 0; i < w.word.length; i++) {
                const r = w.direction === 'H' ? w.row : w.row + i;
                const c = w.direction === 'H' ? w.col + i : w.col;
                newGrid[r][c] = '';
            }
        });
        setUserGrid(newGrid);

        // Auto-select first cell
        setSelectedCell({ r: words[0].row, c: words[0].col });
    }, [words, gridSize]);

    const handleKey = (char) => {
        if (!selectedCell) return;
        const { r, c } = selectedCell;

        const newGrid = [...userGrid.map(row => [...row])];
        newGrid[r][c] = char;
        setUserGrid(newGrid);

        // Check for completion
        checkCompletion(newGrid);

        // Auto-advance logic could be added here
    };

    const checkCompletion = (currentGrid) => {
        let allCorrect = true;
        const newStatus = {};

        words.forEach((w, idx) => {
            let wordCorrect = true;
            for (let i = 0; i < w.word.length; i++) {
                const r = w.direction === 'H' ? w.row : w.row + i;
                const c = w.direction === 'H' ? w.col + i : w.col;
                if (currentGrid[r][c].toUpperCase() !== w.word[i].toUpperCase()) {
                    wordCorrect = false;
                    allCorrect = false;
                }
            }
            if (wordCorrect) newStatus[idx] = 'correct';
        });

        setStatus(newStatus);
        if (allCorrect) {
            setTimeout(() => onComplete(150), 1000);
        }
    };

    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

    return (
        <div className="flex flex-col gap-6 w-full max-w-sm mx-auto pb-[300px]">
            {/* Crossword Grid */}
            <div
                className="grid gap-1 bg-slate-200 p-1 rounded-xl shadow-inner mx-auto"
                style={{
                    gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
                    width: '100%',
                    maxWidth: '300px'
                }}
            >
                {userGrid.map((row, r) => row.map((cell, c) => {
                    if (cell === null) return <div key={`${r}-${c}`} className="aspect-square bg-slate-800 rounded-sm"></div>;

                    const isSelected = selectedCell?.r === r && selectedCell?.c === c;
                    const wordNum = words.find(w => w.row === r && w.col === c)?.num;

                    return (
                        <button
                            key={`${r}-${c}`}
                            onClick={() => setSelectedCell({ r, c })}
                            className={`aspect-square relative flex items-center justify-center rounded-sm text-xl font-black transition-all
                                ${isSelected ? 'bg-yellow-300 ring-2 ring-yellow-500 z-10 scale-105' : 'bg-white'}
                                ${cell !== '' ? 'text-slate-800' : 'text-transparent'}
                            `}
                        >
                            {wordNum && <span className="absolute top-0.5 left-0.5 text-[8px] text-slate-400 leading-none">{wordNum}</span>}
                            {cell}
                        </button>
                    );
                }))}
            </div>

            {/* Hints Section */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-3">
                <div className="flex items-center gap-2 border-b pb-2">
                    <HelpCircle className="w-5 h-5 text-blue-500" />
                    <span className="font-bold text-slate-700 uppercase tracking-wider text-xs">Dicas</span>
                </div>
                <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto pr-2">
                    {words.map((w, i) => (
                        <button
                            key={i}
                            onClick={() => setSelectedCell({ r: w.row, c: w.col })}
                            className={`text-sm flex gap-3 items-start text-left w-full p-1 rounded hover:bg-slate-50 transition-colors ${status[i] === 'correct' ? 'opacity-40' : ''}`}
                        >
                            <span className="font-black text-blue-600 bg-blue-50 w-5 h-5 flex items-center justify-center rounded text-[10px] shrink-0 mt-0.5">
                                {w.num}
                            </span>
                            <span className={`text-slate-600 font-medium ${status[i] === 'correct' ? 'line-through' : ''}`}>
                                <span className="text-[10px] font-bold text-slate-400 mr-1">[{w.direction === 'H' ? 'HOR' : 'VER'}]</span>
                                {w.hint}
                            </span>
                            {status[i] === 'correct' && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5 ml-auto" />}
                        </button>
                    ))}
                </div>
            </div>

            {/* Custom Keyboard */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-100/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-7 gap-2 shadow-2xl z-50 max-w-md mx-auto rounded-t-[2rem]">
                {alphabet.map(l => (
                    <button
                        key={l}
                        onClick={() => handleKey(l)}
                        className="h-10 bg-white border-b-2 border-slate-300 rounded-lg flex items-center justify-center font-bold text-slate-700 active:bg-blue-500 active:text-white active:border-b-0 active:translate-y-0.5 transition-all"
                    >
                        {l}
                    </button>
                ))}
                <button
                    onClick={() => handleKey('')}
                    className="col-span-2 h-10 bg-rose-50 border-b-2 border-rose-200 rounded-lg flex items-center justify-center font-bold text-rose-600 text-xs uppercase"
                >
                    Apagar
                </button>
            </div>
        </div>
    );
};

export default CrosswordGame;
