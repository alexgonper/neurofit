import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Home, Trophy, Zap, ArrowUp, CheckCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const Stats = ({ userProfile, onBack }) => {
    return (
        <div className="min-h-screen bg-slate-50 p-6 max-w-md mx-auto overflow-y-auto pb-20">
            <header className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="p-2 bg-white rounded-xl shadow-sm border border-slate-200">
                    <Home size={20} className="text-slate-600" />
                </button>
                <h1 className="text-2xl font-black text-slate-800">Minha Evolução</h1>
            </header>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <Card className="bg-emerald-50 border-emerald-100">
                    <Trophy className="text-emerald-600 mb-2" size={24} />
                    <div className="text-2xl font-black text-emerald-800">{userProfile.stats?.totalHits || 0}</div>
                    <div className="text-xs font-bold text-emerald-600 uppercase">Acertos Totais</div>
                </Card>
                <Card className="bg-blue-50 border-blue-100">
                    <Zap className="text-blue-600 mb-2" size={24} />
                    <div className="text-2xl font-black text-blue-800">{userProfile.points}</div>
                    <div className="text-xs font-bold text-blue-600 uppercase">Pontos Totais</div>
                </Card>
            </div>

            {userProfile.stats?.history?.length > 0 && (
                <div className="space-y-6 mb-8">
                    <Card className="p-4">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <ArrowUp className="text-blue-600 w-4 h-4" />
                            </div>
                            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Evolução de Pontos</h3>
                        </div>
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={userProfile.stats.history}>
                                    <defs>
                                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis
                                        dataKey="day"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                                        label={{ value: 'Dia', position: 'insideBottom', offset: -5, fontSize: 10, fill: '#94a3b8' }}
                                    />
                                    <YAxis hide domain={['auto', 'auto']} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                                        labelFormatter={(day) => `Dia ${day}`}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="score"
                                        stroke="#2563eb"
                                        strokeWidth={4}
                                        fillOpacity={1}
                                        fill="url(#colorScore)"
                                        animationDuration={1500}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    <Card className="p-4">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="p-2 bg-emerald-100 rounded-lg">
                                <CheckCircle className="text-emerald-600 w-4 h-4" />
                            </div>
                            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Performance Diária</h3>
                        </div>
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={userProfile.stats.history} barGap={4}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis
                                        dataKey="day"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                                    />
                                    <YAxis hide />
                                    <Tooltip
                                        cursor={{ fill: '#f8fafc' }}
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                                    />
                                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }} />
                                    <Bar
                                        dataKey="hits"
                                        fill="#10b981"
                                        radius={[6, 6, 0, 0]}
                                        name="Acertos"
                                        animationDuration={1500}
                                    />
                                    <Bar
                                        dataKey="misses"
                                        fill="#ef4444"
                                        radius={[6, 6, 0, 0]}
                                        name="Erros"
                                        animationDuration={1500}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>
            )}

            <h3 className="font-bold text-slate-800 mb-4 px-2 text-sm uppercase tracking-wider">Histórico Recente</h3>
            <div className="space-y-4">
                {userProfile.stats?.history?.length > 0 ? (
                    userProfile.stats.history.slice().reverse().map((h, i) => (
                        <Card key={i} className="flex justify-between items-center py-4">
                            <div>
                                <div className="font-black text-slate-800">DIA {h.day}</div>
                                <div className="text-xs text-slate-500 font-bold uppercase">{h.score} PONTOS</div>
                            </div>
                            <div className="flex gap-4">
                                <div className="text-center">
                                    <div className="text-emerald-600 font-black">{h.hits}</div>
                                    <div className="text-[8px] font-bold text-slate-400">ACERTOS</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-red-500 font-black">{h.misses}</div>
                                    <div className="text-[8px] font-bold text-slate-400">ERROS</div>
                                </div>
                            </div>
                        </Card>
                    ))
                ) : (
                    <div className="text-center py-12 text-slate-400 font-medium">
                        Você ainda não completou nenhum treino.
                    </div>
                )}
            </div>

            <div className="mt-8">
                <Button size="large" variant="secondary" onClick={onBack} className="w-full">
                    Voltar ao Painel
                </Button>
            </div>
        </div>
    );
};

export default Stats;
