import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Brain, Mail, Lock, User, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { checkSupabaseHealth } from '../../utils/supabaseHealth';

export default function Auth({ onAuthSuccess }) {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const [supabaseHealthy, setSupabaseHealthy] = useState(null);
    const [checkingHealth, setCheckingHealth] = useState(true);

    useEffect(() => {
        const checkHealth = async () => {
            const { healthy, error } = await checkSupabaseHealth();
            setSupabaseHealthy(healthy);
            if (!healthy) {
                setError(error);
            }
            setCheckingHealth(false);
        };
        checkHealth();
    }, []);


    const handleAuth = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // Timeout de 5 segundos para autenticação
            const timeoutPromise = new Promise((_, reject) => {
                setTimeout(() => reject(new Error('Tempo limite excedido. Verifique sua conexão.')), 5000);
            });

            if (isLogin) {
                const authPromise = supabase.auth.signInWithPassword({
                    email,
                    password,
                });

                const { data, error } = await Promise.race([authPromise, timeoutPromise]);

                if (error) throw error;
                onAuthSuccess(data.user);
            } else {
                const authPromise = supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: { name },
                    },
                });

                const { data, error } = await Promise.race([authPromise, timeoutPromise]);

                if (error) throw error;
                if (data.user) {
                    setSuccessMessage('Cadastro realizado! Por favor, verifique seu e-mail para confirmar a conta.');
                    setTimeout(() => {
                        setSuccessMessage(null);
                        setIsLogin(true);
                    }, 5000);
                }

            }
        } catch (err) {
            setError(err.message || 'Erro ao autenticar. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[#0a0a0a]">
            <div className="w-full max-w-md bg-[#161616] rounded-3xl p-8 border border-white/10 shadow-2xl">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-600/20">
                        <Brain className="text-white w-10 h-10" />
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">Treino Cognitivo</h1>
                    <p className="text-gray-400 text-sm">
                        {isLogin ? 'Bem-vindo de volta!' : 'Crie sua conta para começar'}
                    </p>
                </div>

                <form onSubmit={handleAuth} className="space-y-4">
                    {!isLogin && (
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Seu Nome"
                                required
                                className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                    )}

                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                        <input
                            type="email"
                            placeholder="E-mail"
                            required
                            className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                        <input
                            type="password"
                            placeholder="Senha"
                            required
                            className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {successMessage && (
                        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm animate-fade-in-down">
                            <div className="bg-[#161616] border border-emerald-500/30 text-emerald-400 p-6 rounded-3xl shadow-2xl shadow-emerald-500/10 flex items-center gap-4">
                                <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center shrink-0">
                                    <Brain className="w-6 h-6 text-emerald-500" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white tracking-wide">Tudo pronto!</h4>
                                    <p className="text-sm opacity-80 leading-relaxed">{successMessage}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-4 rounded-xl flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                            <div>
                                <p className="font-semibold mb-1">Erro de Conexão</p>
                                <p className="text-xs opacity-90">{error}</p>
                                {!supabaseHealthy && (
                                    <p className="text-xs opacity-75 mt-2">
                                        💡 Dica: Verifique se o projeto Supabase está ativo ou configure um novo projeto.
                                    </p>
                                )}
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading || checkingHealth || !supabaseHealthy}
                        className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
                    >
                        {checkingHealth ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Verificando conexão...
                            </>
                        ) : loading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                {isLogin ? 'Entrar' : 'Criar Conta'}
                                <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                        {isLogin ? 'Não tem uma conta? Cadastre-se' : 'Já tem uma conta? Entre aqui'}
                    </button>
                </div>
            </div>
        </div>
    );
}
