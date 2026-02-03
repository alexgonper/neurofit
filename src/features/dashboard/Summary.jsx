import React from 'react';
import { Trophy, Zap, Brain, Smile, CheckCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const Summary = ({ score, sessionStats, userProfile, onViewDashboard }) => {
    const total = sessionStats.hits + sessionStats.misses;
    const efficiency = total > 0 ? Math.round((sessionStats.hits / total) * 100) : 0;

    const getFeedback = () => {
        if (efficiency >= 95) return {
            title: "Excelência Cognitiva!",
            text: "Sua precisão foi quase perfeita. Sua atenção aos detalhes está muito aguçada hoje.",
            color: "text-emerald-600",
            icon: <Zap className="text-yellow-400 w-5 h-5" />
        };
        if (efficiency >= 80) return {
            title: "Ótimo Desempenho!",
            text: "Você manteve um ritmo excelente. Sua mente está operando em alta velocidade.",
            color: "text-blue-600",
            icon: <Brain className="text-blue-500 w-5 h-5" />
        };
        if (efficiency >= 60) return {
            title: "Bom Trabalho!",
            text: "Sua constância é admirável. Continue treinando para converter mais desafios em acertos.",
            color: "text-orange-600",
            icon: <Smile className="text-orange-500 w-5 h-5" />
        };
        return {
            title: "Treino Concluído!",
            text: "O mais importante é a prática diária. Amanhã sua mente estará ainda mais preparada.",
            color: "text-slate-600",
            icon: <CheckCircle className="text-slate-400 w-5 h-5" />
        };
    };

    const feedbackMsg = getFeedback();
    const lastHistory = userProfile.stats.history[userProfile.stats.history.length - 1];

    return (
        <div className="h-screen bg-slate-50 flex items-center justify-center p-6 text-center">
            <div className="max-w-md w-full animate-in zoom-in duration-500">
                <Trophy className="mx-auto text-yellow-500 mb-6" size={80} />
                <h1 className="text-3xl font-bold text-slate-800 mb-2">Dia Concluído!</h1>
                <p className="text-slate-500 mb-8">+ {score} Pontos para sua mente.</p>

                <Card className="mb-6 p-6 border-none shadow-xl bg-white">
                    <div className="flex flex-col items-center mb-6">
                        <div className="flex items-center gap-2 mb-2">
                            {feedbackMsg.icon}
                            <h2 className={`font-black text-lg uppercase tracking-tight ${feedbackMsg.color}`}>
                                {feedbackMsg.title}
                            </h2>
                        </div>
                        <p className="text-slate-500 text-sm leading-relaxed px-4">
                            {feedbackMsg.text}
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-4 bg-slate-50 rounded-2xl mb-6">
                        <div className="text-center">
                            <span className="block text-2xl font-black text-emerald-600">{sessionStats.hits}</span>
                            <span className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Acertos</span>
                        </div>
                        <div className="w-px bg-slate-200 h-8 self-center mx-auto" />
                        <div className="text-center">
                            <span className="block text-2xl font-black text-blue-600">{efficiency}%</span>
                            <span className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Eficiência</span>
                        </div>
                    </div>

                    <div className="flex justify-between px-2 pt-2 border-t border-slate-100">
                        <div className="text-left">
                            <span className="text-[10px] uppercase text-slate-400 font-bold tracking-widest">Sua Jornada</span>
                            <span className="block text-sm font-black text-slate-800">Dia {userProfile.currentDay - 1} de 30</span>
                        </div>
                        <div className="text-right">
                            <span className="text-[10px] uppercase text-slate-400 font-bold tracking-widest">Total Acumulado</span>
                            <span className="block text-sm font-black text-blue-600">{userProfile.points} pts</span>
                        </div>
                    </div>
                </Card>

                {lastHistory?.analysis && (
                    <Card className="mb-6 p-5 border-l-4 border-l-purple-500 bg-purple-50/50">
                        <div className="flex items-center gap-2 mb-2">
                            <Brain className="text-purple-600" size={20} />
                            <h3 className="font-black text-purple-800 text-sm uppercase tracking-wider">
                                Análise Clínica: {lastHistory.analysis.title}
                            </h3>
                        </div>
                        <p className="text-purple-900/80 text-xs leading-relaxed font-medium text-justify">
                            {lastHistory.analysis.text}
                        </p>
                    </Card>
                )}

                <Button size="large" onClick={onViewDashboard} className="w-full py-6 text-lg shadow-lg shadow-blue-100">
                    Continuar para o Painel
                </Button>
            </div>
        </div>
    );
};

export default Summary;
