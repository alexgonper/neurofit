import React from 'react';
import Button from '../../../components/ui/Button';

const RotationMatchGame = ({ game, onComplete }) => {
    return (
        <div className="flex flex-col items-center pt-8 space-y-10">
            <div className="flex items-center gap-12">
                <div className="text-7xl bg-white p-6 rounded-3xl shadow-lg border-2 border-slate-100">{game.data.icon1}</div>
                <div className="text-7xl bg-white p-6 rounded-3xl shadow-lg border-2 border-slate-100 transition-all" style={{ transform: `rotate(${game.data.rot}deg)` }}>
                    {game.data.icon2}
                </div>
            </div>
            <div className="flex gap-4 w-full">
                <Button className="flex-1" variant="success" onClick={() => game.data.isMatch ? onComplete(50) : onComplete(0, 'Eram diferentes!')}>IGUAIS</Button>
                <Button className="flex-1" variant="danger" onClick={() => !game.data.isMatch ? onComplete(50) : onComplete(0, 'Eram iguais!')}>DIFERENTES</Button>
            </div>
        </div>
    );
};

export default RotationMatchGame;
