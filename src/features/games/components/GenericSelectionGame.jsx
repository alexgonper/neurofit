import React from 'react';
import Button from '../../../components/ui/Button';
import { toTitleCase } from '../../../utils/stringUtils';

const GenericSelectionGame = ({ game, onComplete }) => {
    const hasBigBox = !['time', 'odd_even'].includes(game.type);

    const getFontSize = () => {
        const text = game.data.q || (game.type === 'logic' ? game.data.group : '');
        if (typeof text === 'string') {
            if (text.length > 12) return 'text-2xl';
            if (text.length > 8) return 'text-3xl';
            if (text.length >= 7) return 'text-4xl';
        }
        if (['sequence', 'patterns', 'math_ops', 'money', 'alphabetical', 'logic', 'syllables', 'antonyms', 'opposites_list', 'rhymes'].includes(game.type)) return 'text-4xl';
        return 'text-6xl';
    };

    return (
        <div className="flex flex-col items-center space-y-6 pt-4">
            {hasBigBox && (
                <div className={`p-12 rounded-3xl ${game.color} w-full text-center border-4 border-slate-200 shadow-inner bg-white overflow-hidden`}>
                    <div className={`${getFontSize()} font-black ${game.type === 'colors' ? game.data.colorClass : 'text-slate-800'} break-words`}>
                        {(() => {
                            if (game.type === 'logic') return game.data.group;
                            if (game.type === 'calc') return game.data.q;
                            if (game.type === 'change') return (
                                <div className="text-4xl space-y-2">
                                    <div>Preço: R$ {game.data.price},00</div>
                                    <div>Pagou: R$ {game.data.pay},00</div>
                                </div>
                            );
                            if (game.type === 'sequence') return game.data.sequence.join(' - ');
                            if (game.type === 'colors') return game.data.text;
                            if (game.type === 'associations') return (
                                <div className="text-2xl space-y-2">
                                    {game.data.q.split('|').map((part, i) => (
                                        <div key={i}>{part.trim()}</div>
                                    ))}
                                </div>
                            );
                            if (game.type === 'money') return (
                                <div className="text-3xl whitespace-nowrap overflow-visible">
                                    {game.data.q}
                                </div>
                            );
                            return game.data.q;
                        })()}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 w-full gap-4">
                {game.type === 'colors' ? (
                    <>
                        <Button size="large" variant="success" onClick={() => game.data.isMatch ? onComplete(50) : onComplete(0, 'Errado!')}>Sim</Button>
                        <Button size="large" variant="danger" onClick={() => !game.data.isMatch ? onComplete(50) : onComplete(0, 'Errado!')}>Não</Button>
                    </>
                ) : (
                    game.data.options.map((opt, i) => (
                        <Button
                            key={i}
                            variant="secondary"
                            size="large"
                            onClick={() => {
                                const isCorrect = (opt === game.data.answer);
                                if (isCorrect) onComplete(50);
                                else onComplete(0, 'Tente novamente');
                            }}
                        >
                            {toTitleCase(opt)}
                        </Button>
                    ))
                )}
            </div>
        </div>
    );
};

export default GenericSelectionGame;
