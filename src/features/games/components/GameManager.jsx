import React from 'react';
import GenericSelectionGame from './GenericSelectionGame';
import MemoryGame from './MemoryGame';
import SortingGame from './SortingGame';
import SpatialGame from './SpatialGame';
import FocusGame from './FocusGame';
import OrderingGame from './OrderingGame';
import WordBuilderGame from './WordBuilderGame';
import FaceMemoryGame from './FaceMemoryGame';
import CountingGame from './CountingGame';
import DirectionGame from './DirectionGame';
import OddOneOutGame from './OddOneOutGame';
import LetterSearchGame from './LetterSearchGame';
import GridSearchGame from './GridSearchGame';
import AnagramGame from './AnagramGame';
import SimonGame from './SimonGame';
import SudokuGame from './SudokuGame';
import MemoryGridGame from './MemoryGridGame';
import SymbolMathGame from './SymbolMathGame';
import NumberPyramidGame from './NumberPyramidGame';
import SpeedNumbersGame from './SpeedNumbersGame';
import RotationMatchGame from './RotationMatchGame';
import TrackObjectGame from './TrackObjectGame';
import MatrixReasoningGame from './MatrixReasoningGame';
import DressUpGame from './DressUpGame';
import DifferenceSearchGame from './DifferenceSearchGame';
import CrosswordGame from './CrosswordGame';
import FeedbackModal from '../../../components/ui/FeedbackModal';

const GameManager = ({ currentGame, gameIdx, totalExercises, onComplete, feedback, onCloseFeedback }) => {
    if (!currentGame) return null;
    const commonProps = { game: currentGame, onComplete };

    const renderCurrentGame = () => {
        switch (currentGame.type) {
            case 'logic':
            case 'calc':
            case 'sequence':
            case 'change':
            case 'colors':
            case 'antonyms':
            case 'odd_even':
            case 'associations':
            case 'time':
            case 'patterns':
            case 'syllables':
            case 'rhymes':
            case 'math_ops':
            case 'vowels':
            case 'initial_letter':
            case 'money':
            case 'categories_item':
            case 'opposites_list':
            case 'alphabetical':
            case 'missing_letter':
                return <GenericSelectionGame {...commonProps} />;
            case 'memory':
                return <MemoryGame {...commonProps} />;
            case 'sorting':
                return <SortingGame {...commonProps} />;
            case 'spatial':
                return <SpatialGame {...commonProps} />;
            case 'focus':
                return <FocusGame {...commonProps} />;
            case 'ordering':
                return <OrderingGame {...commonProps} />;
            case 'words':
                return <WordBuilderGame {...commonProps} />;
            case 'faces':
                return <FaceMemoryGame {...commonProps} />;
            case 'counting':
                return <CountingGame {...commonProps} />;
            case 'directions':
                return <DirectionGame {...commonProps} />;
            case 'difference':
                return <OddOneOutGame {...commonProps} />;
            case 'detail':
                return <LetterSearchGame {...commonProps} />;
            case 'grid_search':
                return <GridSearchGame {...commonProps} />;
            case 'anagram':
                return <AnagramGame {...commonProps} />;
            case 'simon':
                return <SimonGame {...commonProps} />;
            case 'sudoku':
                return <SudokuGame {...commonProps} />;
            case 'memory_grid':
                return <MemoryGridGame {...commonProps} />;
            case 'symbol_math':
                return <SymbolMathGame {...commonProps} />;
            case 'number_pyramid':
                return <NumberPyramidGame {...commonProps} />;
            case 'speed_numbers':
                return <SpeedNumbersGame {...commonProps} />;
            case 'rotation_match':
                return <RotationMatchGame {...commonProps} />;
            case 'track_object':
                return <TrackObjectGame {...commonProps} />;
            case 'matrix_reasoning':
                return <MatrixReasoningGame {...commonProps} />;
            case 'dress_up':
                return <DressUpGame {...commonProps} />;
            case 'find_difference':
                return <DifferenceSearchGame {...commonProps} />;
            case 'crossword':
                return <CrosswordGame {...commonProps} />;
            default:
                return <div>Tipo de jogo desconhecido: {currentGame.type}</div>;
        }
    };

    const formatDescription = (text) => {
        if (!text) return null;
        const highlights = {
            'OPOSTO': 'bg-yellow-300 text-yellow-900 px-2 rounded-lg shadow-sm',
            'PRIMEIRO': 'bg-sky-200 text-sky-900 px-2 rounded-lg shadow-sm',
            'PRIMEIRA': 'bg-sky-200 text-sky-900 px-2 rounded-lg shadow-sm',
            'NÃO': 'bg-rose-200 text-rose-900 px-2 rounded-lg shadow-sm',
            'SÍLABAS': 'bg-indigo-200 text-indigo-900 px-2 rounded-lg shadow-sm'
        };

        const regex = new RegExp(`(${Object.keys(highlights).join('|')})`, 'g');
        const parts = text.split(regex);

        return parts.map((part, i) => {
            if (highlights[part]) {
                return (
                    <span key={i} className={`${highlights[part]} inline-block mx-1 transform -rotate-1`}>
                        {part}
                    </span>
                );
            }
            return part;
        });
    };

    return (
        <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-50 overflow-hidden">
            <div className={`p-4 ${currentGame.color} flex justify-between items-center shadow-sm z-10`}>
                <div className="flex items-center gap-2">
                    <currentGame.icon className={`w-6 h-6 ${currentGame.textColor}`} />
                    <span className={`font-bold ${currentGame.textColor}`}>{currentGame.title}</span>
                </div>
                <div className="text-sm font-bold opacity-50 bg-white/50 px-2 py-1 rounded">{gameIdx + 1}/{totalExercises}</div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto">
                <p className="text-center text-slate-800 text-3xl font-black mb-8 leading-tight">
                    {formatDescription(currentGame.description)}
                </p>
                {renderCurrentGame()}
            </div>

            <FeedbackModal isOpen={feedback.isOpen} message={feedback.message} type={feedback.type} onClose={onCloseFeedback} />
        </div>
    );
};

export default GameManager;
