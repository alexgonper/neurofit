import { supabase } from '../lib/supabase';

export const checkSupabaseHealth = async () => {
    try {
        const timeoutPromise = new Promise((_, reject) => {
            setTimeout(() => reject(new Error('Timeout')), 3000);
        });

        // Tentar fazer uma chamada simples ao Supabase
        const healthPromise = supabase.auth.getSession();

        await Promise.race([healthPromise, timeoutPromise]);

        return { healthy: true, error: null };
    } catch (error) {
        console.error('Supabase health check failed:', error);
        return {
            healthy: false,
            error: 'Não foi possível conectar ao servidor. Verifique sua conexão ou entre em contato com o suporte.'
        };
    }
};
