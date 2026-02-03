import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { profileService } from './services/profileService';
import { getDayPlan, fetchGameContent } from './core/gameEngine';
import { generateClinicalAnalysis } from './core/clinicalAnalysis';
import { clearSupabaseData } from './utils/clearSupabaseData';

// Components
import Welcome from './features/dashboard/Welcome';
import MoodCheck from './features/dashboard/MoodCheck';
import Dashboard from './features/dashboard/Dashboard';
import Summary from './features/dashboard/Summary';
import Stats from './features/dashboard/Stats';
import Auth from './features/dashboard/Auth';
import GameManager from './features/games/components/GameManager';

const DEFAULT_PROFILE = {
  name: 'Usuário',
  streak: 0,
  currentDay: 1,
  points: 0,
  lastPlayed: null,
  stats: {
    totalHits: 0,
    totalMisses: 0,
    history: []
  }
};

const OFFLINE_MODE = import.meta.env.VITE_OFFLINE_MODE === 'true';

export default function App() {
  const [session, setSession] = useState(null);
  const [view, setView] = useState('loading');
  const [userProfile, setUserProfile] = useState(DEFAULT_PROFILE);
  const [isContentReady, setIsContentReady] = useState(false);
  const [offlineMode, setOfflineMode] = useState(OFFLINE_MODE);

  const [todaysExercises, setTodaysExercises] = useState([]); // Array de configs
  const [activeGameData, setActiveGameData] = useState(null); // Objeto completo do jogo atual
  const [loadingGame, setLoadingGame] = useState(false);
  const [gameIdx, setGameIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [sessionStats, setSessionStats] = useState({ hits: 0, misses: 0 });
  const [feedback, setFeedback] = useState({ isOpen: false, message: '', type: 'error' });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [sessionMood, setSessionMood] = useState(null);
  const [gameLogs, setGameLogs] = useState([]);
  const [currentStartTime, setCurrentStartTime] = useState(null);

  // 1. Monitorar Sessão do Supabase
  useEffect(() => {
    let mounted = true;
    let timeoutId;
    let initialCheckStarted = false;

    const initializeApp = async () => {
      if (initialCheckStarted) return;
      initialCheckStarted = true;

      try {
        // Reduzimos o timeout inicial para 2s.
        // Se o Supabase estiver travado no getSession por causa de lock de banco de dados (IndexedDB),
        // nós falhamos rápido aqui para não deixar o usuário no vácuo.
        const timeoutPromise = new Promise((_, reject) => {
          timeoutId = setTimeout(() => reject(new Error('Session Check Delay')), 2000);
        });

        const { data: { session }, error } = await Promise.race([
          supabase.auth.getSession(),
          timeoutPromise
        ]);

        if (timeoutId) clearTimeout(timeoutId);
        if (!mounted) return;
        if (error) throw error;

        console.log('✅ Sessão inicial recuperada via getSession');
        setSession(session);
        if (session) {
          await loadUserProfile(session.user);
        } else {
          // Se não houver sessão imediata, aguardamos 1s antes de ir para welcome
          // para dar chance ao evento onAuthStateChange disparar se houver lag
          setTimeout(() => {
            if (mounted && view === 'loading') setView('welcome');
          }, 1000);
        }
      } catch (err) {
        console.warn('⚠️ getSession inicial suspenso ou falhou. Aguardando evento reativo. Erro:', err.message);
        // O Supabase às vezes trava no getSession mas dispara o onAuthStateChange depois.
        // Se após 3s nada mudar o estado de loading, aí sim fazemos a limpeza pesada.
        setTimeout(async () => {
          if (mounted && view === 'loading') {
            console.log('🔄 Recuperando de estado travado detectado...');
            await clearSupabaseData(true);
          }
        }, 3000);
      }
    };

    initializeApp();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return;
      console.log('🔔 Auth Event:', event);

      setSession(session);
      if (session) {
        await loadUserProfile(session.user);
      } else if (event === 'SIGNED_OUT' || (event === 'INITIAL_SESSION' && !session)) {
        setView('welcome');
      }
    });

    return () => {
      mounted = false;
      if (timeoutId) clearTimeout(timeoutId);
      subscription.unsubscribe();
    };
  }, []);

  // 2. Carregar Perfil do Usuário e Migrar Dados se necessário
  const loadUserProfile = async (user) => {
    try {
      // Timeout de 3 segundos para carregamento do perfil
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Timeout ao carregar perfil')), 3000);
      });

      const loadProfilePromise = (async () => {
        let profile;
        try {
          profile = await profileService.getProfile(user.id);
        } catch (err) {
          // Profile will be created by profileService if it doesn't exist
        }

        // Buscar dados do localStorage para migração
        const localData = localStorage.getItem('neurofit_profile');
        const localProfile = localData ? JSON.parse(localData) : null;

        if (!profile) {
          // Se não existir perfil no banco, usar o local como base
          const newProfileData = localProfile || {
            name: user.user_metadata?.name || 'Veterano',
            ...DEFAULT_PROFILE
          };

          await profileService.updateProfile(user.id, {
            name: newProfileData.name,
            streak: newProfileData.streak,
            current_day: newProfileData.currentDay,
            points: newProfileData.points,
            total_hits: newProfileData.stats?.totalHits || 0,
            total_misses: newProfileData.stats?.totalMisses || 0
          });

          // Se tiver histórico no local, migrar para a tabela correspondente
          if (localProfile?.stats?.history?.length > 0) {
            for (const entry of localProfile.stats.history) {
              await profileService.saveTrainingSession(user.id, {
                day: entry.day,
                hits: entry.hits,
                misses: entry.misses,
                score: entry.score,
                mood: entry.mood,
                analysis: entry.analysis,
                logs: []
              });
            }
          }

          profile = await profileService.getProfile(user.id);
        }

        // Carregar histórico completo do banco
        const history = await profileService.getHistory(user.id);

        return { profile, history };
      })();

      const { profile, history } = await Promise.race([loadProfilePromise, timeoutPromise]);

      setUserProfile({
        name: profile.name,
        streak: profile.streak,
        currentDay: profile.current_day,
        points: profile.points,
        lastPlayed: profile.last_played,
        stats: {
          totalHits: profile.total_hits,
          totalMisses: profile.total_misses,
          history: history.reverse()
        }
      });
      setView('dashboard');
    } catch (err) {
      console.error('Erro ao carregar perfil:', err);
      // Limpar TODOS os dados corrompidos do Supabase (localStorage, sessionStorage, IndexedDB, cookies)
      await clearSupabaseData();

      // Em caso de erro ou timeout, fazer logout e voltar para welcome
      await supabase.auth.signOut();
      setSession(null);
      setView('welcome');
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return "Bom Dia";
    if (hour >= 12 && hour < 18) return "Boa Tarde";
    return "Boa Noite";
  };

  // Carregar dados do jogo atual quando mudar o index
  useEffect(() => {
    const loadGame = async () => {
      if (!todaysExercises || todaysExercises.length === 0) return;
      if (gameIdx >= todaysExercises.length) return;

      setLoadingGame(true);
      setActiveGameData(null);

      try {
        const config = todaysExercises[gameIdx];
        const data = await fetchGameContent(config);

        if (data) {
          setActiveGameData(data);
        } else {
          console.error("Falha ao gerar jogo (null returned). Pulando...", config);
          handleNextGame();
        }
      } catch (error) {
        console.error("Erro carregando jogo:", error);
      } finally {
        setLoadingGame(false);
      }
    };

    if (view === 'game') {
      loadGame();
    }
  }, [gameIdx, todaysExercises, view]);

  // Generate today's exercise plan when profile loads
  useEffect(() => {
    if (userProfile.currentDay > 0) {
      const plan = getDayPlan(userProfile.currentDay);
      setTodaysExercises(plan);
    }
  }, [userProfile.currentDay]);

  useEffect(() => {
    setCurrentStartTime(Date.now());
  }, [gameIdx, view]);

  const handleStart = () => {
    setGameIdx(0);
    setScore(0);
    setMistakes(0);
    setSessionStats({ hits: 0, misses: 0 });
    setGameLogs([]);
    setIsTransitioning(false);
    setView('game');
  };

  const handleGameComplete = (pts, errorMessage = null) => {
    if (isTransitioning) return;

    if (errorMessage) {
      const newMistakes = mistakes + 1;
      setMistakes(newMistakes);

      if (newMistakes < 3) {
        setFeedback({ isOpen: true, message: errorMessage, type: 'error' });
      } else {
        const timeTaken = (Date.now() - currentStartTime) / 1000;
        const newLog = {
          time: timeTaken,
          result: 'miss',
          type: todaysExercises[gameIdx]?.type || 'unknown',
          timestamp: Date.now()
        };
        setGameLogs(prev => [...prev, newLog]);

        setIsTransitioning(true);
        const finalMisses = sessionStats.misses + 1;
        setSessionStats(prev => ({ ...prev, misses: finalMisses }));
        setFeedback({
          isOpen: true,
          message: "Você atingiu o limite de tentativas. Vamos seguir em frente!",
          type: 'error'
        });

        setMistakes(0);
        setTimeout(() => {
          setIsTransitioning(false);
          if (gameIdx < todaysExercises.length - 1) {
            setGameIdx(gameIdx + 1);
          } else {
            finishDay(score, sessionStats.hits, finalMisses);
          }
        }, 1500);
      }
      return;
    }

    const timeTaken = (Date.now() - currentStartTime) / 1000;
    const newLog = {
      time: timeTaken,
      result: 'hit',
      type: todaysExercises[gameIdx]?.type || 'unknown',
      timestamp: Date.now()
    };
    setGameLogs(prev => [...prev, newLog]);

    setIsTransitioning(true);
    const finalHits = sessionStats.hits + 1;
    setSessionStats(prev => ({ ...prev, hits: finalHits }));
    const newScore = score + pts;
    setScore(newScore);
    setMistakes(0);

    setTimeout(() => {
      setIsTransitioning(false);
      if (gameIdx < todaysExercises.length - 1) {
        setGameIdx(gameIdx + 1);
      } else {
        finishDay(newScore, finalHits, sessionStats.misses);
      }
    }, 400);
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      setSession(null);
      setView('welcome');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  const finishDay = async (finalScore, totalHits, totalMisses) => {
    const analysis = generateClinicalAnalysis(userProfile.name, sessionMood, gameLogs, totalHits, totalMisses);

    if (session) {
      try {
        await profileService.saveTrainingSession(session.user.id, {
          day: userProfile.currentDay,
          hits: totalHits,
          misses: totalMisses,
          score: finalScore,
          mood: sessionMood,
          analysis: analysis,
          logs: gameLogs
        });
        await loadUserProfile(session.user);
      } catch (err) {
        console.error('Erro ao salvar no Supabase:', err);
      }
    }
    setView('summary');
  };

  if (view === 'loading') {
    return (
      <div className="h-screen flex items-center justify-center bg-[#0a0a0a]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  switch (view) {
    case 'welcome':
      return <Welcome onEnter={() => setView('auth')} />;
    case 'auth':
      return <Auth onAuthSuccess={(user) => loadUserProfile(user)} />;
    case 'mood_check':
      return <MoodCheck onSelectMood={(mood) => { setSessionMood(mood); handleStart(); }} />;
    case 'dashboard':
      return <Dashboard userProfile={userProfile} getGreeting={getGreeting} onStartTraining={() => setView('mood_check')} onViewStats={() => setView('stats')} onLogout={handleLogout} />;
    case 'game':
      return (
        loadingGame || !activeGameData ? (
          <div className="flex h-screen items-center justify-center bg-slate-50">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
              <p className="text-slate-500 font-medium">Carregando exercício...</p>
            </div>
          </div>
        ) : (
          <GameManager
            key={gameIdx}
            currentGame={activeGameData}
            gameIdx={gameIdx}
            totalExercises={todaysExercises.length}
            onComplete={handleGameComplete}
            feedback={feedback}
            onCloseFeedback={() => setFeedback({ ...feedback, isOpen: false })}
          />
        )
      );
    case 'summary':
      return <Summary score={score} sessionStats={sessionStats} userProfile={userProfile} onViewDashboard={() => setView('dashboard')} />;
    case 'stats':
      return <Stats userProfile={userProfile} onBack={() => setView('dashboard')} />;
    default:
      return <Welcome onEnter={() => setView('auth')} />;
  }
}
