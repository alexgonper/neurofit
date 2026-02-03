/**
 * Limpa TODOS os dados do Supabase armazenados no navegador
 * Inclui: localStorage, sessionStorage, IndexedDB e cookies
 * E RECARREGA a página para aplicar as mudanças
 */
export const clearSupabaseData = async (autoReload = true) => {
    console.log('🧹 Iniciando limpeza COMPLETA de dados do Supabase...');

    // 1. Limpar localStorage
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.startsWith('sb-') || key.includes('supabase'))) {
            keysToRemove.push(key);
        }
    }
    keysToRemove.forEach(key => {
        localStorage.removeItem(key);
        console.log('  ✓ Removido localStorage:', key);
    });

    // 2. Limpar sessionStorage
    const sessionKeysToRemove = [];
    for (let i = 0; i < sessionStorage.length; i++) {
        const key = sessionStorage.key(i);
        if (key && (key.startsWith('sb-') || key.includes('supabase'))) {
            sessionKeysToRemove.push(key);
        }
    }
    sessionKeysToRemove.forEach(key => {
        sessionStorage.removeItem(key);
        console.log('  ✓ Removido sessionStorage:', key);
    });

    // 3. Limpar IndexedDB (CRÍTICO - é aqui que o Supabase armazena a sessão!)
    try {
        const databases = await window.indexedDB.databases();
        for (const db of databases) {
            if (db.name && (db.name.includes('supabase') || db.name.includes('sb-'))) {
                await new Promise((resolve, reject) => {
                    const request = window.indexedDB.deleteDatabase(db.name);
                    request.onsuccess = () => {
                        console.log('  ✓ Removido IndexedDB:', db.name);
                        resolve();
                    };
                    request.onerror = () => reject(request.error);
                    request.onblocked = () => {
                        console.warn('  ⚠️ IndexedDB bloqueado:', db.name);
                        resolve(); // Continuar mesmo se bloqueado
                    };
                });
            }
        }
    } catch (err) {
        console.warn('  ⚠️ Erro ao limpar IndexedDB:', err);
    }

    // 4. Limpar cookies do Supabase
    document.cookie.split(";").forEach((c) => {
        const cookie = c.trim();
        if (cookie.startsWith('sb-') || cookie.includes('supabase')) {
            const eqPos = cookie.indexOf("=");
            const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
            document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
            console.log('  ✓ Removido cookie:', name);
        }
    });

    console.log('✅ Limpeza COMPLETA concluída!');

    // 5. RECARREGAR a página para aplicar as mudanças (simula hard reset)
    if (autoReload) {
        // Prevenção de loop infinito: se já recarregamos nos últimos 10 segundos, não recarrega de novo
        const lastReload = sessionStorage.getItem('last_auto_reload');
        const now = Date.now();

        if (lastReload && (now - parseInt(lastReload)) < 10000) {
            console.warn('⚠️ Recarregamento automático ignorado para evitar loop infinito. O problema pode ser de rede.');
            return;
        }

        sessionStorage.setItem('last_auto_reload', now.toString());
        console.log('🔄 Recarregando página para aplicar mudanças...');
        setTimeout(() => {
            window.location.reload();
        }, 500);
    }
};
