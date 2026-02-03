import React, { useState, useEffect, useRef } from 'react';

const AnagramGame = ({ game, onComplete }) => {
    const [built, setBuilt] = useState([]);
    const [pool, setPool] = useState(game.data.scrambled.map((l, i) => ({ l, i })));
    const [isWrong, setIsWrong] = useState(false);
    const [showHint, setShowHint] = useState(false);
    const completedRef = useRef(false);

    const tapPool = (item) => {
        if (completedRef.current) return;
        setBuilt([...built, item]);
        setPool(pool.filter(p => p.i !== item.i));
    };
    const tapBuilt = (item) => {
        if (completedRef.current) return;
        setPool([...pool, item]);
        setBuilt(built.filter(b => b.i !== item.i));
    };

    useEffect(() => {
        const word = built.map(b => b.l).join('');
        if (word.toUpperCase() === game.data.word.toUpperCase()) {
            if (!completedRef.current) {
                completedRef.current = true;
                setIsWrong(false);
                setTimeout(() => onComplete(100), 500);
            }
        } else if (built.length === game.data.word.length) {
            setIsWrong(true);
            setTimeout(() => setIsWrong(false), 500);
        }
    }, [built, game.data.word, onComplete]);

    return (
        <div className="flex flex-col items-center pt-10 space-y-8">
            <div className={`flex gap-2 min-h-[4rem] transition-all ${isWrong ? 'animate-shake' : ''}`}>
                {built.map(item => (
                    <button key={item.i} onClick={() => tapBuilt(item)} className="w-14 h-14 bg-pink-600 text-white rounded-xl text-2xl font-bold shadow-lg animate-in zoom-in">{item.l}</button>
                ))}
                {built.length === 0 && <span className="text-slate-300 italic">Toque nas letras abaixo</span>}
            </div>

            <div className="flex gap-2 flex-wrap justify-center">
                {pool.map(item => (
                    <button key={item.i} onClick={() => tapPool(item)} className="w-14 h-14 bg-white text-slate-700 border-b-4 border-slate-200 rounded-xl text-2xl font-bold active:scale-95 transition-all">{item.l}</button>
                ))}
            </div>

            {built.length === game.data.word.length && built.map(b => b.l).join('').toUpperCase() !== game.data.word.toUpperCase() && (
                <div className="text-red-500 font-bold animate-bounce text-sm">
                    Tente outra combinação!
                </div>
            )}

            {showHint ? (
                <div className="bg-amber-50 border border-amber-100 p-3 rounded-xl text-amber-800 text-xs font-bold uppercase tracking-widest">
                    Dica: Começa com "{game.data.word[0]}"
                </div>
            ) : (
                <button
                    onClick={() => setShowHint(true)}
                    className="text-slate-400 text-xs font-bold hover:text-slate-600 transition-colors uppercase tracking-widest pt-4"
                >
                    Precisa de uma dica?
                </button>
            )}
        </div>
    );
};

export default AnagramGame;
