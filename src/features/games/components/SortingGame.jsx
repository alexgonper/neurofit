import React from 'react';
import Button from '../../../components/ui/Button';
import { toTitleCase } from '../../../utils/stringUtils';

const SortingGame = ({ game, onComplete }) => {
    return (
        <div className="flex flex-col items-center space-y-8 pt-4">
            <div className="bg-white p-10 rounded-full shadow-lg border-4 border-orange-100">
                <span className="text-4xl font-bold text-slate-800">{game.data.item}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
                <Button
                    className="h-32 text-xl"
                    variant="secondary"
                    onClick={() => game.data.correctCat === game.data.catA ? onComplete(40) : onComplete(0, 'Ops!')}
                >
                    {toTitleCase(game.data.catA)}
                </Button>
                <Button
                    className="h-32 text-xl"
                    variant="secondary"
                    onClick={() => game.data.correctCat === game.data.catB ? onComplete(40) : onComplete(0, 'Ops!')}
                >
                    {toTitleCase(game.data.catB)}
                </Button>
            </div>
        </div>
    );
};

export default SortingGame;
