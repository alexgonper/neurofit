import React, { useState, useEffect } from 'react';
import {
    CheckCircle2, AlertCircle, Shirt, Footprints,
    Wind, Sun, CloudRain, PartyPopper, Moon,
    Clock, Smartphone, Wallet, Key
} from 'lucide-react';

const CLOTHING_ITEMS = [
    { id: 'tshirt', name: 'Camiseta', icon: Shirt, type: 'TOP', sequence: 1, scenarios: ['SUNNY', 'HOT', 'PARTY'] },
    { id: 'sweater', name: 'Suéter', icon: Shirt, type: 'TOP', sequence: 2, scenarios: ['COLD', 'RAINY'] },
    { id: 'jacket', name: 'Casaco', icon: Shirt, type: 'TOP', sequence: 3, scenarios: ['COLD', 'RAINY'] },
    { id: 'shorts', name: 'Shorts', icon: Footprints, type: 'BOTTOM', sequence: 1, scenarios: ['SUNNY', 'HOT'] },
    { id: 'pants', name: 'Calças', icon: Footprints, type: 'BOTTOM', sequence: 1, scenarios: ['COLD', 'RAINY', 'PARTY'] },
    { id: 'socks', name: 'Meias', icon: Footprints, type: 'FEET', sequence: 1, scenarios: ['COLD', 'RAINY', 'PARTY', 'SLEEP'] },
    { id: 'shoes', name: 'Sapatos', icon: Footprints, type: 'FEET', sequence: 2, scenarios: ['SUNNY', 'HOT', 'COLD', 'RAINY', 'PARTY'] },
    { id: 'boots', name: 'Botas', icon: Footprints, type: 'FEET', sequence: 2, scenarios: ['COLD', 'RAINY'] },
    { id: 'hat', name: 'Chapéu', icon: Sun, type: 'HEAD', sequence: 1, scenarios: ['SUNNY', 'HOT'] },
    { id: 'cap', name: 'Touca', icon: Wind, type: 'HEAD', sequence: 1, scenarios: ['COLD'] },
    { id: 'pajamas_top', name: 'Pijama (cima)', icon: Moon, type: 'TOP', sequence: 1, scenarios: ['SLEEP'] },
    { id: 'pajamas_bottom', name: 'Pijama (baixo)', icon: Moon, type: 'BOTTOM', sequence: 1, scenarios: ['SLEEP'] },
    { id: 'umbrella', name: 'Guarda-chuva', icon: CloudRain, type: 'ACCESSORY', sequence: 1, scenarios: ['RAINY'] },
];

const SCENARIOS = {
    SUNNY: { name: 'DIA DE SOL', icon: Sun, targetCount: 3, description: 'Vista-se para um passeio no sol.' },
    COLD: { name: 'DIA DE FRIO', icon: Wind, targetCount: 4, description: 'Está muito frio lá fora! Se proteja.' },
    RAINY: { name: 'DIA DE CHUVA', icon: CloudRain, targetCount: 4, description: 'Vai chover! Não se esqueça da proteção.' },
    PARTY: { name: 'FESTA', icon: PartyPopper, targetCount: 3, description: 'Vista-se para uma festa de aniversário.' },
    SLEEP: { name: 'HORA DE DORMIR', icon: Moon, targetCount: 3, description: 'Prepare-se para uma boa noite de sono.' }
};

const DressUpGame = ({ game, onComplete }) => {
    const { scenario: scenarioKey } = game.data;
    const scenario = SCENARIOS[scenarioKey];

    const [selected, setSelected] = useState([]);
    const [error, setError] = useState(null);
    const [options, setOptions] = useState([]);

    useEffect(() => {
        const correctItems = CLOTHING_ITEMS.filter(item => item.scenarios.includes(scenarioKey));
        const otherItems = CLOTHING_ITEMS.filter(item => !item.scenarios.includes(scenarioKey));

        const gameOptions = [
            ...correctItems,
            ...otherItems.slice(0, Math.min(otherItems.length, 8 - correctItems.length))
        ];

        setOptions(gameOptions.sort(() => Math.random() - 0.5));
    }, [scenarioKey]);

    const handleSelect = (item) => {
        if (selected.find(s => s.id === item.id)) {
            setSelected(selected.filter(s => s.id !== item.id));
            setError(null);
            return;
        }

        if (!item.scenarios.includes(scenarioKey)) {
            setError(`Esse item não combina com ${scenario.name}!`);
            setTimeout(() => setError(null), 2000);
            return;
        }

        const newSelected = [...selected, item];
        setSelected(newSelected);
        setError(null);

        const correctSelected = newSelected.filter(s => s.scenarios.includes(scenarioKey));
        if (correctSelected.length === scenario.targetCount) {
            setTimeout(() => onComplete(100), 1000);
        }
    };

    const remaining = scenario.targetCount - selected.length;

    return (
        <div className="flex flex-col gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-slate-100 flex flex-col items-center gap-4">
                <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
                    <scenario.icon className="w-6 h-6 text-blue-500" />
                    <span className="font-bold text-slate-700">{scenario.name}</span>
                </div>

                {/* Silhouette Area */}
                <div className="relative w-full h-72 bg-gradient-to-b from-sky-50 to-white rounded-2xl flex items-center justify-center overflow-hidden border-2 border-slate-100">
                    <div className="relative z-0 opacity-20">
                        <svg width="120" height="240" viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="50" cy="25" r="15" fill="currentColor" className="text-slate-400" />
                            <path d="M50 45 C30 45, 20 60, 20 80 L20 120 L35 120 L35 180 C35 190, 45 190, 45 180 L45 130 L55 130 L55 180 C55 190, 65 190, 65 180 L65 120 L80 120 L80 80 C80 60, 70 45, 50 45 Z" fill="currentColor" className="text-slate-400" />
                            <path d="M20 80 L10 110 C8 115, 12 118, 15 115 L25 100" stroke="currentColor" strokeWidth="6" strokeLinecap="round" className="text-slate-400" />
                            <path d="M80 80 L90 110 C92 115, 88 118, 85 115 L75 100" stroke="currentColor" strokeWidth="6" strokeLinecap="round" className="text-slate-400" />
                        </svg>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                        <div className="flex flex-wrap gap-2 justify-center max-w-[80%]">
                            {selected.map(item => (
                                <div key={item.id} className="bg-white border-2 border-blue-200 text-blue-600 w-12 h-12 flex items-center justify-center rounded-xl shadow-lg transform hover:scale-110 transition-transform animate-in zoom-in-50 duration-300">
                                    <item.icon className="w-8 h-8" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-center">
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">{scenario.description}</p>
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    {remaining > 0 ? (
                        <div className="bg-amber-50 px-4 py-2 rounded-xl border border-amber-100 flex items-center gap-2">
                            <span className="animate-pulse w-2 h-2 bg-amber-400 rounded-full"></span>
                            <span className="text-amber-700 font-bold text-sm uppercase">FALTAM {remaining} PEÇAS</span>
                        </div>
                    ) : (
                        <div className="bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 flex items-center gap-2 animate-bounce">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                            <span className="text-emerald-700 font-black text-sm uppercase">ROUPA COMPLETA!</span>
                        </div>
                    )}
                </div>
            </div>

            {error && (
                <div className="bg-rose-50 text-rose-600 p-4 rounded-2xl flex items-center gap-3 border border-rose-100 shadow-sm animate-in slide-in-from-top-4 duration-300">
                    <div className="bg-rose-100 p-2 rounded-full">
                        <AlertCircle className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold">{error}</span>
                </div>
            )}

            <div className="grid grid-cols-4 gap-3 bg-slate-100 p-3 rounded-[2rem]">
                {options.map((item) => {
                    const isSelected = selected.find(s => s.id === item.id);
                    return (
                        <button
                            key={item.id}
                            onClick={() => handleSelect(item)}
                            className={`aspect-square flex flex-col items-center justify-center gap-1 rounded-2xl transition-all duration-200 group
                                ${isSelected
                                    ? 'bg-blue-600 shadow-lg shadow-blue-200 text-white -translate-y-1'
                                    : 'bg-white border-b-4 border-slate-200 text-slate-600 hover:border-blue-400 hover:text-blue-500 active:translate-y-1 active:border-b-0'
                                }`}
                        >
                            <div className={`p-2 rounded-lg transition-colors ${isSelected ? 'bg-blue-500' : 'bg-slate-50 group-hover:bg-blue-50'}`}>
                                <item.icon className="w-7 h-7" />
                            </div>
                            <span className="text-[9px] font-black uppercase truncate w-full px-1">{item.name}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default DressUpGame;
