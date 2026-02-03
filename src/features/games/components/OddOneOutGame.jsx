import React, { useState } from 'react';
import { shuffle } from '../../../utils/arrayUtils';

const OddOneOutGame = ({ game, onComplete }) => {
    const [items] = useState(() => shuffle([game.data.icon, game.data.icon, game.data.icon, game.data.icon, game.data.odd]));

    return (
        <div className="grid grid-cols-2 gap-6 pt-10">
            {items.map((icon, i) => (
                <button key={i} onClick={() => icon === game.data.odd ? onComplete(40) : onComplete(0, 'Este é igual aos outros!')}
                    className="text-6xl bg-white aspect-square rounded-3xl shadow-lg border-2 border-slate-50 flex items-center justify-center active:bg-red-50">
                    {icon}
                </button>
            ))}
        </div>
    );
};

export default OddOneOutGame;
