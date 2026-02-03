
import { supabase } from '../lib/supabase';

export const contentService = {
    // Busca N itens aleatórios de forma eficiente
    async getRandom(table, count = 1, filter = null) {
        try {
            let queryCount = supabase.from(table).select('*', { count: 'exact', head: true });
            if (filter) queryCount = queryCount.eq(filter.col, filter.val);

            const { count: total, error } = await queryCount;
            if (error) throw error;
            if (!total) return [];

            const selected = new Set();
            const limit = Math.min(count, total);

            // Otimização: se tabela pequena, traz tudo e embaralha no cliente
            if (limit > 20 || limit === total) {
                let q = supabase.from(table).select('*');
                if (filter) q = q.eq(filter.col, filter.val);
                const { data } = await q;
                return data ? data.sort(() => 0.5 - Math.random()).slice(0, limit) : [];
            }

            while (selected.size < limit) {
                selected.add(Math.floor(Math.random() * total));
            }

            const promises = [...selected].map(idx => {
                let q = supabase.from(table).select('*').range(idx, idx);
                if (filter) q = q.eq(filter.col, filter.val);
                return q.then(res => res.data?.[0]);
            });

            const results = await Promise.all(promises);
            return results.filter(Boolean);
        } catch (err) {
            console.error(`Erro fetch ${table}:`, err);
            return [];
        }
    },

    async getWord(length) {
        const res = await this.getRandom('game_words', 1, { col: 'length', val: length });
        return res[0]?.word || 'CASA';
    },

    async getWords(count, length) {
        const filter = length ? { col: 'length', val: length } : null;
        const res = await this.getRandom('game_words', count, filter);
        return res.map(r => r.word);
    },

    async getCategories(count = 1) {
        const cats = await this.getRandom('game_categories', count);
        const hydrated = await Promise.all(cats.map(async (c) => {
            const { data } = await supabase.from('game_category_items').select('item').eq('category_id', c.id);
            return { title: c.title, items: data ? data.map(i => i.item) : [] };
        }));
        return hydrated;
    },

    async getIcons(count = 1) {
        const data = await this.getRandom('game_icons', count);
        if (data.length === 0) {
            // Fallback: usar ícones hardcoded
            const fallbackIcons = ['⭐', '🌟', '💫', '✨', '🔥', '💧', '🌈', '🎨', '🎭', '🎪', '🎯', '🎲', '🎰', '🎮', '🎸', '🎹', '🎺', '🎻', '🎼', '🎵'];
            return fallbackIcons.slice(0, count);
        }
        return data.map(d => d.icon);
    },

    async getAntonyms(count = 1) {
        const data = await this.getRandom('game_antonyms', count);
        if (data.length === 0) {
            // Fallback: usar antônimos hardcoded
            const fallbackAntonyms = [
                { word: 'QUENTE', antonym: 'FRIO' },
                { word: 'ALTO', antonym: 'BAIXO' },
                { word: 'GRANDE', antonym: 'PEQUENO' },
                { word: 'CLARO', antonym: 'ESCURO' }
            ];
            return fallbackAntonyms.slice(0, count).map(d => ({ w: d.word, a: d.antonym }));
        }
        return data.map(d => ({ w: d.word, a: d.antonym }));
    },

    async getAssociations(count = 1) {
        const data = await this.getRandom('game_associations', count);
        if (data.length === 0) {
            // Fallback: usar associações hardcoded
            const fallbackAssociations = [
                { question: 'DIA está para SOL, assim como NOITE está para...', answer: 'LUA', options: ['LUA', 'ESTRELA', 'CÉU', 'ESCURO'] }
            ];
            return fallbackAssociations.slice(0, count).map(d => ({ q: d.question, a: d.answer, o: d.options }));
        }
        return data.map(d => ({ q: d.question, a: d.answer, o: d.options }));
    },

    async getRhymes(count = 1) {
        const data = await this.getRandom('game_rhymes', count);
        if (data.length === 0) {
            // Fallback: usar rimas hardcoded
            const fallbackRhymes = [
                { word: 'GATO', rhyme: 'PATO', options: ['PATO', 'RATO', 'MATO', 'CASA'] }
            ];
            return fallbackRhymes.slice(0, count).map(d => ({ w: d.word, r: d.rhyme, o: d.options }));
        }
        return data.map(d => ({ w: d.word, r: d.rhyme, o: d.options }));
    },

    async getSyllables(count = 1) {
        const data = await this.getRandom('game_syllables', count);
        if (data.length === 0) {
            // Fallback: usar sílabas hardcoded
            const fallbackSyllables = [
                { word: 'CASA', count: 2 },
                { word: 'BOLA', count: 2 },
                { word: 'COMPUTADOR', count: 4 }
            ];
            return fallbackSyllables.slice(0, count).map(d => ({ w: d.word, count: d.count }));
        }
        return data.map(d => ({ w: d.word, count: d.count }));
    },

    async getMathOps(count = 1) {
        // Geramos as operações de forma dinâmica para garantir variedade infinita
        const ops = [];
        for (let i = 0; i < count; i++) {
            const type = ['+', '-', 'x'][Math.floor(Math.random() * 3)];
            let n1, n2, res, op;

            if (type === '+') {
                n1 = Math.floor(Math.random() * 40) + 10;
                n2 = Math.floor(Math.random() * 40) + 10;
                res = n1 + n2;
                op = '+';
            } else if (type === '-') {
                n1 = Math.floor(Math.random() * 50) + 40;
                n2 = Math.floor(Math.random() * 30) + 1;
                res = n1 - n2;
                op = '-';
            } else {
                n1 = Math.floor(Math.random() * 9) + 2;
                n2 = Math.floor(Math.random() * 9) + 2;
                res = n1 * n2;
                op = 'x';
            }
            ops.push({ n1, n2, res, op });
        }
        return ops;
    },

    async getStaticList(type) {
        try {
            const { data, error } = await supabase.from('game_static_content').select('content').eq('type', type);

            if (error || !data || data.length === 0) {
                // Fallback: usar listas hardcoded se não houver dados no banco
                const fallbackData = {
                    grocery: ['🍎 Maçã', '🍌 Banana', '🥛 Leite', '🍞 Pão', '🧀 Queijo', '🥚 Ovos', '🍚 Arroz', '🍝 Macarrão', '🥕 Cenoura', '🍅 Tomate'],
                    faces: [
                        { name: 'João Silva', gender: 'm', photo: '👨' },
                        { name: 'Maria Santos', gender: 'f', photo: '👩' },
                        { name: 'Pedro Costa', gender: 'm', photo: '👨‍🦱' },
                        { name: 'Ana Oliveira', gender: 'f', photo: '👩‍🦰' }
                    ]
                };
                return fallbackData[type] || [];
            }

            return data[0].content || [];
        } catch (err) {
            console.error(`Erro ao buscar ${type}:`, err);
            // Fallback em caso de erro
            const fallbackData = {
                grocery: ['🍎 Maçã', '🍌 Banana', '🥛 Leite', '🍞 Pão', '🧀 Queijo', '🥚 Ovos', '🍚 Arroz', '🍝 Macarrão', '🥕 Cenoura', '🍅 Tomate'],
                faces: [
                    { name: 'João Silva', gender: 'm', photo: '👨' },
                    { name: 'Maria Santos', gender: 'f', photo: '👩' },
                    { name: 'Pedro Costa', gender: 'm', photo: '👨‍🦱' },
                    { name: 'Ana Oliveira', gender: 'f', photo: '👩‍🦰' }
                ]
            };
            return fallbackData[type] || [];
        }
    }
};
