import React from 'react';
import { Brain, Zap, LogOut } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const Dashboard = ({ userProfile, getGreeting, onStartTraining, onViewStats, onLogout }) => {
    return (
        <div className="min-h-screen bg-slate-100 p-6 pb-24 max-w-md mx-auto">
            <header className="flex justify-between items-center mb-8 pt-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800">{getGreeting()}, {userProfile.name}</h1>
                    <p className="text-slate-500 font-medium">Vamos treinar hoje?</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-200">
                        <Brain className="text-blue-600" />
                    </div>
                    <button
                        onClick={onLogout}
                        className="bg-white p-2 rounded-xl shadow-sm border border-slate-200 hover:bg-red-50 hover:border-red-300 transition-all duration-200 group"
                        title="Sair"
                    >
                        <LogOut className="text-slate-600 group-hover:text-red-600 transition-colors" size={20} />
                    </button>
                </div>
            </header>

            <Card className="mb-8 bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-none shadow-blue-200 shadow-xl">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <span className="inline-block bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-2 backdrop-blur-sm">DIA {userProfile.currentDay}</span>
                        <h2 className="text-2xl font-bold">Treino Diário</h2>
                    </div>
                </div>
                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                    <Zap className="text-yellow-300" size={32} />
                    <div>
                        <span className="block text-lg font-bold">30 Exercícios</span>
                        <span className="text-xs opacity-70">Sessão completa de hoje</span>
                    </div>
                </div>
                <Button
                    variant="warning"
                    className="mt-6 w-full"
                    onClick={onStartTraining}
                >
                    Começar Treino de Hoje
                </Button>
            </Card>

            <div className="flex justify-between items-center mb-4 px-2">
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider">Evolução de Acertos</h3>
                <button onClick={onViewStats} className="text-blue-600 text-xs font-bold hover:underline">Ver Detalhes</button>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-8">
                <div className="flex justify-between mb-6">
                    <div className="text-center">
                        <span className="block text-2xl font-black text-emerald-600">{userProfile.stats?.totalHits || 0}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Acertos</span>
                    </div>
                    <div className="w-px bg-slate-100" />
                    <div className="text-center">
                        <span className="block text-2xl font-black text-red-500">{userProfile.stats?.totalMisses || 0}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Erros</span>
                    </div>
                    <div className="w-px bg-slate-100" />
                    <div className="text-center">
                        <span className="block text-2xl font-black text-blue-600">
                            {userProfile.stats?.totalHits + userProfile.stats?.totalMisses > 0
                                ? Math.round((userProfile.stats.totalHits / (userProfile.stats.totalHits + userProfile.stats.totalMisses)) * 100)
                                : 0}%
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Eficiência</span>
                    </div>
                </div>

                <h3 className="font-bold text-slate-800 mb-2 text-xs uppercase tracking-wider">Sua Jornada (30 Dias)</h3>
                <div className="grid grid-cols-10 gap-2">
                    {Array.from({ length: 30 }).map((_, i) => {
                        const dayNum = i + 1;
                        const isDone = dayNum < userProfile.currentDay;
                        const isCurrent = dayNum === userProfile.currentDay;

                        return (
                            <div
                                key={i}
                                className={`h-4 rounded-full transition-all duration-500
                    ${isDone ? 'bg-green-500' : (isCurrent ? 'bg-blue-600 shadow-lg shadow-blue-200 ring-2 ring-blue-100' : 'bg-slate-100')}
                  `}
                                title={`Dia ${dayNum}`}
                            />
                        )
                    })}
                </div>
                <div className="flex justify-between mt-3 px-1">
                    <span className="text-[10px] font-bold text-slate-400">INÍCIO</span>
                    <span className="text-[10px] font-bold text-slate-400">DIA {userProfile.currentDay} DE 30</span>
                    <span className="text-[10px] font-bold text-slate-400">FIM</span>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
