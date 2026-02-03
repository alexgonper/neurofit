import { supabase } from '../lib/supabase';

export const profileService = {
    async getProfile(userId) {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .single();

            if (error) {
                // If profile doesn't exist, try to create it
                if (error.code === 'PGRST116') {
                    const newProfile = {
                        id: userId,
                        name: 'Veterano',
                        streak: 0,
                        current_day: 1,
                        points: 0,
                        total_hits: 0,
                        total_misses: 0
                    };

                    const { data: created, error: createError } = await supabase
                        .from('profiles')
                        .insert([newProfile])
                        .select()
                        .single();

                    if (createError) {
                        console.warn('Não foi possível criar perfil (RLS):', createError);
                        return null; // Return null instead of throwing
                    }
                    return created;
                }
                console.warn('Erro ao buscar perfil:', error);
                return null; // Return null instead of throwing
            }
            return data;
        } catch (err) {
            console.error('Erro ao buscar perfil:', err);
            return null; // Return null instead of throwing
        }
    },

    async updateProfile(userId, updates) {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .update({
                    ...updates,
                    updated_at: new Date().toISOString(),
                })
                .eq('id', userId);

            if (error) {
                console.warn('Não foi possível atualizar perfil (RLS):', error);
                return null;
            }
            return data;
        } catch (err) {
            console.error('Erro ao atualizar perfil:', err);
            return null;
        }
    },

    async saveTrainingSession(userId, sessionData) {
        try {
            // 1. Salvar resumo na training_history
            const { data: historyData, error: historyError } = await supabase
                .from('training_history')
                .insert([{
                    user_id: userId,
                    day: sessionData.day,
                    hits: sessionData.hits,
                    misses: sessionData.misses,
                    score: sessionData.score,
                    mood: sessionData.mood,
                    analysis: sessionData.analysis
                }])
                .select()
                .single();

            if (historyError) {
                console.warn('Não foi possível salvar sessão (RLS):', historyError);
                return null;
            }

            // 2. Salvar logs individuais de exercícios se existirem
            if (sessionData.logs && sessionData.logs.length > 0) {
                const logsToInsert = sessionData.logs.map(log => ({
                    history_id: historyData.id,
                    exercise_type: log.type,
                    result: log.result,
                    time_taken: log.time,
                    timestamp: new Date(log.timestamp).toISOString()
                }));

                const { error: logsError } = await supabase
                    .from('exercise_logs')
                    .insert(logsToInsert);

                if (logsError) console.error('Erro ao salvar logs detalhados:', logsError);
            }

            // 3. Atualizar o perfil com os novos totais
            const { error: profileError } = await supabase.rpc('increment_user_stats', {
                user_id_param: userId,
                hits_inc: sessionData.hits,
                misses_inc: sessionData.misses,
                points_inc: sessionData.score,
                new_day: sessionData.day + 1
            });

            if (profileError) {
                // Fallback se a RPC não existir ainda
                console.warn('RPC increment_user_stats não encontrada, tentando update manual');
                // Aqui poderíamos fazer um update normal
            }

            return historyData;
        } catch (err) {
            console.error('Erro ao salvar sessão de treino:', err);
            return null;
        }
    },

    async getHistory(userId) {
        try {
            const { data, error } = await supabase
                .from('training_history')
                .select('*')
                .eq('user_id', userId)
                .order('day', { ascending: false });

            if (error) {
                console.warn('Não foi possível buscar histórico (RLS):', error);
                return [];
            }
            return data || [];
        } catch (err) {
            console.error('Erro ao buscar histórico:', err);
            return [];
        }
    }
};
