
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const wordsData = JSON.parse(fs.readFileSync('./src/data/words.json', 'utf8'));

async function migrate() {
    console.log('Iniciando migração...');

    // 1. Palavras
    console.log('Migrando palavras...');
    for (const [len, words] of Object.entries(wordsData.words)) {
        const payload = words.map(w => ({ word: w, length: parseInt(len) }));
        // Batch insert em pedaços de 1000 para não estourar
        for (let i = 0; i < payload.length; i += 1000) {
            const { error } = await supabase.from('game_words').insert(payload.slice(i, i + 1000));
            if (error) console.error('Erro em game_words:', error);
        }
    }

    // 2. Categorias
    console.log('Migrando categorias...');
    for (const [key, cat] of Object.entries(wordsData.categories)) {
        const { data: catData, error: catError } = await supabase
            .from('game_categories')
            .insert({ key, title: cat.title })
            .select()
            .single();

        if (catError) {
            console.error('Erro em game_categories:', catError);
            continue;
        }

        const itemsPayload = cat.items.map(item => ({ category_id: catData.id, item }));
        const { error: itemsError } = await supabase.from('game_category_items').insert(itemsPayload);
        if (itemsError) console.error('Erro em game_category_items:', itemsError);
    }

    // 3. Antônimos
    console.log('Migrando antônimos...');
    const antonymsPayload = wordsData.antonyms.map(a => ({ word: a.w, antonym: a.a }));
    const { error: antError } = await supabase.from('game_antonyms').insert(antonymsPayload);
    if (antError) console.error('Erro em game_antonyms:', antError);

    // 4. Associações
    console.log('Migrando associações...');
    const assocPayload = wordsData.associations.map(a => ({ question: a.q, answer: a.a, options: a.o }));
    const { error: assocError } = await supabase.from('game_associations').insert(assocPayload);
    if (assocError) console.error('Erro em game_associations:', assocError);

    // 5. Rimas
    console.log('Migrando rimas...');
    const rhymesPayload = wordsData.rhymes.map(r => ({ word: r.w, rhyme: r.r, options: r.o }));
    const { error: rhymesError } = await supabase.from('game_rhymes').insert(rhymesPayload);
    if (rhymesError) console.error('Erro em game_rhymes:', rhymesError);

    // 6. Sílabas
    console.log('Migrando sílabas...');
    const syllablesPayload = wordsData.syllables.map(s => ({ word: s.w, count: s.count }));
    const { error: syllError } = await supabase.from('game_syllables').insert(syllablesPayload);
    if (syllError) console.error('Erro em game_syllables:', syllError);

    // 7. Math Ops
    console.log('Migrando math ops...');
    const mathPayload = wordsData.mathOps.map(m => ({ n1: m.n1, n2: m.n2, res: m.res, op: m.op }));
    const { error: mathError } = await supabase.from('game_math_ops').insert(mathPayload);
    if (mathError) console.error('Erro em game_math_ops:', mathError);

    // 8. Ícones
    console.log('Migrando ícones...');
    const iconsPayload = wordsData.icons.map(icon => ({ icon }));
    const { error: iconsError } = await supabase.from('game_icons').insert(iconsPayload);
    if (iconsError) console.error('Erro em game_icons:', iconsError);

    // 9. Conteúdo Estático (Grocery e Faces)
    console.log('Migrando conteúdo estático...');
    const staticContent = [
        {
            type: 'grocery',
            content: [
                'PÃO', 'LEITE', 'CAFÉ', 'ARROZ', 'FEIJÃO', 'CARNE', 'PEIXE', 'OVOS',
                'MAÇÃ', 'BANANA', 'SUCO', 'QUEIJO', 'MANTEIGA', 'AÇÚCAR', 'SAL', 'BOLO',
                'SOPA', 'MACARRÃO', 'VINHO', 'FRANGO', 'TOMATE', 'BATATA', 'CEBOLA', 'ALHO'
            ]
        },
        {
            type: 'faces',
            content: [
                { name: 'Carlos', icon: '👨‍🦳', gender: 'm' },
                { name: 'Maria', icon: '👩‍🦳', gender: 'f' },
                { name: 'João', icon: '👴', gender: 'm' },
                { name: 'Ana', icon: '👵', gender: 'f' },
                { name: 'José', icon: '👨', gender: 'm' },
                { name: 'Tereza', icon: '👩', gender: 'f' }
            ]
        }
    ];
    const { error: staticError } = await supabase.from('game_static_content').insert(staticContent);
    if (staticError) console.error('Erro em game_static_content:', staticError);

    console.log('Migração concluída!');
}

migrate();
