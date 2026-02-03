import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';

const WordBuilderGame = ({ game, onComplete }) => {
    const [built, setBuilt] = useState([]);
    const [pool, setPool] = useState(game.data.scrambled.map((l, i) => ({ l, i }))); // track index to allow duplicate letters

    const handleLetterClick = (letterObj) => {
        setBuilt([...built, letterObj]);
        setPool(pool.filter(p => p.i !== letterObj.i));
    };

    const handleReset = () => {
        setBuilt([]);
        setPool(game.data.scrambled.map((l, i) => ({ l, i })));
    };

    useEffect(() => {
        const word = built.map(b => b.l).join('');
        if (word === game.data.answer) {
            setTimeout(() => onComplete(50), 500);
        } else if (built.length === game.data.answer.length) {
            onComplete(0, 'Tente novamente!');
            handleReset();
        }
    }, [built, game.data.answer]);

    return (
        <div className="flex flex-col justify-center space-y-10 pt-4">
            <div className="flex justify-center gap-2 min-h-[80px] bg-pink-50 p-6 rounded-2xl">
                {game.data.answer.split('').map((_, i) => (
                    <div key={i} className="w-14 h-14 border-b-4 border-pink-300 flex items-center justify-center text-3xl font-bold text-pink-800">
                        {built[i] ? built[i].l : ''}
                    </div>
                ))}
            </div>

            <div className="flex flex-wrap justify-center gap-4">
                {pool.map((obj) => (
                    <button
                        key={obj.i}
                        onClick={() => handleLetterClick(obj)}
                        className="w-16 h-16 bg-white shadow-md rounded-xl text-2xl font-bold text-slate-700 border-2 border-slate-200 active:scale-90"
                    >
                        {obj.l}
                    </button>
                ))}
            </div>

            <Button size="small" variant="secondary" onClick={handleReset} className="self-center">Limpar</Button>
        </div>
    );
};

export default WordBuilderGame;
