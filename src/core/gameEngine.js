
import {
    ShoppingBag, Calculator, Shapes, ArrowRight, Move, Grid, Search,
    ArrowUp, Type, Palette, Brain, Clock, Smile, Zap, RotateCcw, Eye, Hash, Coins, ArrowDown, Shirt
} from 'lucide-react';
import { contentService } from '../services/contentService';
import { shuffle } from '../utils/arrayUtils';

export const fetchGameContent = async (config) => {
    const { type, difficulty, cycle } = config;

    // Ajuste de dificuldade (1-15 scale)
    let baseDiff = 3; // Easy
    if (difficulty === 'medium') baseDiff = 7;
    if (difficulty === 'hard') baseDiff = 12;

    const scaledDiff = baseDiff + (cycle * 0.7);

    switch (type) {
        case 'memory': {
            let count = 2;
            if (difficulty === 'medium') count = 3;
            if (difficulty === 'hard') count = 5;

            const groceryItems = await contentService.getStaticList('grocery');
            const shuffled = shuffle(groceryItems);
            const items = shuffled.slice(0, count);
            const distractors = shuffled.slice(count, count + 4);
            return {
                type: 'memory',
                title: 'Lista de Compras',
                description: `Memorize estes ${count} itens.`,
                data: { items, distractors },
                icon: ShoppingBag,
                color: 'bg-emerald-100',
                textColor: 'text-emerald-800'
            };
        }
        case 'logic': {
            const isSemantic = Math.random() > 0.5;
            const isNumbers = Math.random() > 0.5;
            let group, options, intruder, answer;

            if (isSemantic) {
                // Fetch 4 random categories
                const cats = await contentService.getCategories(4);
                if (cats.length < 2) return null; // Safety

                const targetCat = cats[0];
                const otherCats = cats.slice(1);

                group = targetCat.title;
                const numOptions = 4;

                const otherCatsItems = otherCats.flatMap(c => c.items);
                const targetIntruder = otherCatsItems[Math.floor(Math.random() * otherCatsItems.length)];
                const targetCorrect = shuffle(targetCat.items).slice(0, numOptions - 1);

                options = shuffle([...targetCorrect, targetIntruder]);
                answer = targetIntruder;
            } else if (isNumbers) {
                group = 'NÚMEROS PARES';
                const correct = ['2', '4', '6', '8', '10', '12', '14', '16', '18', '20'];
                const intruders = ['3', '5', '7', '9', '11', '13', '15', '17', '19'];

                const numOptions = 4;
                const targetIntruder = intruders[Math.floor(Math.random() * intruders.length)];
                const targetCorrect = shuffle(correct).slice(0, numOptions - 1);

                options = shuffle([...targetCorrect, targetIntruder]);
                answer = targetIntruder;
            } else {
                group = 'NÚMEROS ÍMPARES';
                const correct = ['1', '3', '5', '7', '9', '11', '13', '15', '17', '19'];
                const intruders = ['2', '4', '6', '8', '10', '12', '14', '16', '18', '20'];

                const numOptions = 4;
                const targetIntruder = intruders[Math.floor(Math.random() * intruders.length)];
                const targetCorrect = shuffle(correct).slice(0, numOptions - 1);

                options = shuffle([...targetCorrect, targetIntruder]);
                answer = targetIntruder;
            }

            return {
                type: 'logic',
                title: 'O Intruso',
                description: `Qual NÃO pertence ao grupo?`,
                data: { group, options, answer },
                icon: Shapes,
                color: 'bg-blue-100',
                textColor: 'text-blue-800'
            };
        }
        case 'calc': {
            const n1 = Math.floor(Math.random() * (scaledDiff * 1.5)) + 1;
            const n2 = Math.floor(Math.random() * (scaledDiff * 1.5)) + 1;
            const ans = n1 + n2;
            const opts = [ans, ans + 2, ans - 2, ans + 5].filter(n => n >= 0);
            const uniqueOpts = [...new Set(opts)];
            while (uniqueOpts.length < 4) uniqueOpts.push((uniqueOpts[uniqueOpts.length - 1] || 0) + 7);

            return {
                type: 'calc',
                title: 'MATEMÁTICA',
                description: 'QUANTO É A SOMA?',
                data: { q: `${n1} + ${n2}`, options: shuffle(uniqueOpts), answer: ans },
                icon: Calculator,
                color: 'bg-amber-100',
                textColor: 'text-amber-800'
            };
        }
        case 'sequence': {
            let start, step;

            if (difficulty === 'easy') {
                // Fácil: Saltos simples (1, 2, 5, 10) e números iniciais baixos
                start = Math.floor(Math.random() * 15) + 1;
                step = [1, 2, 5, 10][Math.floor(Math.random() * 4)];
            } else if (difficulty === 'medium') {
                // Médio: Saltos de 2 a 8, números até 40, pode ser decrescente
                start = Math.floor(Math.random() * 40) + 1;
                step = (Math.floor(Math.random() * 7) + 2) * (Math.random() > 0.7 ? -1 : 1);
            } else {
                // Difícil: Saltos de 3 a 15, números até 90, decrescentes comuns
                start = Math.floor(Math.random() * 90) + 10;
                step = (Math.floor(Math.random() * 12) + 3) * (Math.random() > 0.5 ? -1 : 1);
            }

            // Garantir que a sequência não fique negativa
            const safeStart = step < 0 ? Math.max(start, Math.abs(step) * 4 + 5) : start;

            const seq = [safeStart, safeStart + step, safeStart + (step * 2), safeStart + (step * 3)];
            const hiddenIdx = 3;
            const ans = seq[hiddenIdx];
            seq[hiddenIdx] = '?';

            // Gerar opções mais inteligentes baseadas no passo
            const opts = shuffle([
                ans,
                ans + Math.abs(step),
                ans - Math.abs(step),
                ans + (step > 0 ? 1 : -1)
            ]);

            return {
                type: 'sequence',
                title: 'COMPLETE A SÉRIE',
                description: 'QUAL O PRÓXIMO NÚMERO?',
                data: { sequence: seq, options: opts, answer: ans },
                icon: ArrowRight,
                color: 'bg-purple-100',
                textColor: 'text-purple-800'
            };
        }
        case 'sorting': {
            const isLivingPair = Math.random() > 0.5;
            // Fetch logic manually since filters are specific
            const cats = await contentService.getRandom('game_categories', 2);
            // Fallback if not enough cats
            if (cats.length < 2) return null;

            // Hydrate items
            const catAItems = await contentService.getRandom('game_category_items', 10, { col: 'category_id', val: cats[0].id });
            const itemA = catAItems[0]?.item || 'ITEM';

            return {
                type: 'sorting',
                title: 'CATEGORIAS',
                description: `ISSO É UM(A)...`,
                data: { item: itemA, correctCat: cats[0].title, catA: cats[0].title, catB: cats[1].title },
                icon: Move,
                color: 'bg-orange-100',
                textColor: 'text-orange-800'
            };
        }
        case 'spatial': {
            const gridSize = scaledDiff > 10 ? 5 : (scaledDiff > 6 ? 4 : 3);
            const cellCount = gridSize * gridSize;
            const targetCount = Math.min(2 + Math.floor(scaledDiff / 2.5), 8);
            const targets = [];
            while (targets.length < targetCount) {
                const r = Math.floor(Math.random() * cellCount);
                if (!targets.includes(r)) targets.push(r);
            }
            return {
                type: 'spatial',
                title: 'ONDE ESTAVA?',
                description: 'MEMORIZE OS QUADRADOS ILUMINADOS.',
                data: { gridSize, targets },
                icon: Grid,
                color: 'bg-indigo-100',
                textColor: 'text-indigo-800'
            };
        }
        case 'focus': {
            const icons = await contentService.getIcons(20); // fetch pool
            const targetIcon = icons[0];
            const distractorIcons = icons.slice(1);

            const totalItems = 8 + Math.floor(scaledDiff);
            const items = [];
            let targetCount = 0;

            for (let i = 0; i < totalItems; i++) {
                if (Math.random() > (scaledDiff > 5 ? 0.7 : 0.6)) {
                    items.push({ icon: targetIcon, isTarget: true });
                    targetCount++;
                } else {
                    items.push({ icon: distractorIcons[Math.floor(Math.random() * distractorIcons.length)], isTarget: false });
                }
            }
            if (targetCount === 0) { items[0] = { icon: targetIcon, isTarget: true }; }

            return {
                type: 'focus',
                title: 'Atenção Total',
                description: `Toque em todos os ${targetIcon}`,
                data: { items: shuffle(items), targetIcon },
                icon: Search,
                color: 'bg-red-100',
                textColor: 'text-red-800'
            };
        }
        case 'ordering': {
            const count = 3 + (scaledDiff > 6 ? 1 : 0);
            const nums = [];
            while (nums.length < count) {
                const n = Math.floor(Math.random() * 50) + 1;
                if (!nums.includes(n)) nums.push(n);
            }

            const isAscending = Math.random() > 0.5;

            return {
                type: 'ordering',
                title: isAscending ? 'ORDEM CRESCENTE' : 'ORDEM DECRESCENTE',
                description: isAscending ? 'DO MENOR PARA O MAIOR.' : 'DO MAIOR PARA O MENOR.',
                data: {
                    numbers: nums,
                    correct: isAscending ? [...nums].sort((a, b) => a - b) : [...nums].sort((a, b) => b - a)
                },
                icon: isAscending ? ArrowUp : ArrowDown,
                color: 'bg-cyan-100',
                textColor: 'text-cyan-800'
            };
        }
        case 'words': {
            const len = scaledDiff < 6 ? 3 : (scaledDiff < 10 ? 4 : 5);
            const word = await contentService.getWord(len);

            return {
                type: 'words',
                title: 'Monta Palavras',
                description: 'Que palavra é essa?',
                data: { scrambled: shuffle(word.split('')), answer: word },
                icon: Type,
                color: 'bg-pink-100',
                textColor: 'text-pink-800'
            };
        }
        case 'colors': {
            const colors = [
                { name: 'VERMELHO', hex: 'text-red-500', val: 'red' },
                { name: 'AZUL', hex: 'text-blue-500', val: 'blue' },
                { name: 'VERDE', hex: 'text-green-500', val: 'green' },
                { name: 'AMARELO', hex: 'text-yellow-500', val: 'yellow' }
            ];

            const textObj = colors[Math.floor(Math.random() * 4)];
            const isTargetMatch = Math.random() > 0.5;
            let colorObj;

            if (isTargetMatch) {
                colorObj = textObj;
            } else {
                const otherColors = colors.filter(c => c.val !== textObj.val);
                colorObj = otherColors[Math.floor(Math.random() * otherColors.length)];
            }

            return {
                type: 'colors',
                title: 'Cor e Palavra',
                description: 'A cor da tinta é igual à cor da palavra?',
                data: { text: textObj.name, colorClass: colorObj.hex, isMatch: (textObj.val === colorObj.val) },
                icon: Palette,
                color: 'bg-slate-100',
                textColor: 'text-slate-900'
            };
        }
        case 'antonyms': {
            const items = await contentService.getAntonyms(4);
            const item = items[0];
            const others = items.slice(1).map(i => i.a);

            return {
                type: 'antonyms', title: 'Oposto', description: `Qual o OPOSTO de:`,
                data: { q: item.w, answer: item.a, options: shuffle([item.a, ...others]) },
                icon: Type, color: 'bg-slate-100', textColor: 'text-slate-800'
            };
        }
        case 'odd_even': {
            const num = Math.floor(Math.random() * 99) + 1;
            const isEven = num % 2 === 0;
            return {
                type: 'odd_even', title: 'PAR OU ÍMPAR?', description: `O NÚMERO ${num} É...`,
                data: { q: num, answer: isEven ? 'PAR' : 'ÍMPAR', options: ['PAR', 'ÍMPAR'] },
                icon: Calculator, color: 'bg-emerald-100', textColor: 'text-emerald-800'
            };
        }
        case 'associations': {
            const items = await contentService.getAssociations(1);
            const item = items[0];
            return {
                type: 'associations', title: 'Associação', description: 'Complete a lógica:',
                data: { q: item.q, answer: item.a, options: shuffle([item.a, ...item.o]) },
                icon: Brain, color: 'bg-blue-100', textColor: 'text-blue-800'
            };
        }
        case 'time': {
            const h = Math.floor(Math.random() * 11) + 1;
            const m = Math.random() > 0.5 ? 30 : 0;
            const isFuture = Math.random() > 0.5;
            const add = (Math.random() > 0.5 ? 1 : 2);
            const newH = isFuture ? ((h + add + 12) % 12 || 12) : ((h - add + 12) % 12 || 12);
            const timeStr = `${h}:${m === 0 ? '00' : '30'}`;
            const desc = isFuture ? `Se agora são ${timeStr}, que horas serão daqui a ${add}h?` : `Se agora são ${timeStr}, que horas eram há ${add}h?`;

            const options = [
                `${newH}:${m === 0 ? '00' : '30'}`,
                `${(newH + 1) % 12 || 12}:${m === 0 ? '00' : '30'}`,
                `${(newH - 1 + 12) % 12 || 12}:${m === 0 ? '00' : '30'}`,
                `${(newH + 2) % 12 || 12}:${m === 0 ? '00' : '30'}`
            ];

            return {
                type: 'time', title: 'Relógio', description: desc,
                data: { q: '', answer: `${newH}:${m === 0 ? '00' : '30'}`, options: [...new Set(options)].sort() },
                icon: Clock, color: 'bg-purple-100', textColor: 'text-purple-800'
            };
        }
        case 'patterns': {
            const shapes = ['🍎', '⭐', '🚗', '⚽'];
            const s1 = shapes[Math.floor(Math.random() * shapes.length)];
            const s2 = shapes.filter(s => s !== s1)[Math.floor(Math.random() * (shapes.length - 1))];
            return {
                type: 'patterns', title: 'Padrão', description: 'O que vem a seguir?',
                data: { q: `${s1} - ${s2} - ${s1} - ?`, answer: s2, options: [s1, s2] },
                icon: Shapes, color: 'bg-orange-100', textColor: 'text-orange-800'
            };
        }
        case 'counting': {
            const icons = await contentService.getIcons(1);
            const target = icons[0] || '⭐';
            const count = 3 + Math.floor(Math.random() * 3);
            return {
                type: 'counting', title: 'Contagem', description: `Quantos ${target} você vê?`,
                data: { target, count }, icon: Search, color: 'bg-yellow-100', textColor: 'text-yellow-800'
            };
        }
        case 'directions': {
            const targetDir = ['Cima', 'Baixo', 'Esquerda', 'Direita'][Math.floor(Math.random() * 4)];
            return {
                type: 'directions',
                title: 'Direção',
                description: `Toque na seta: ${targetDir.toUpperCase()}`,
                data: { targetDir },
                icon: Move,
                color: 'bg-blue-100',
                textColor: 'text-blue-800'
            };
        }
        case 'faces': {
            const candidates = await contentService.getStaticList('faces');
            const person = candidates[Math.floor(Math.random() * candidates.length)];
            return {
                type: 'faces', title: 'CONHEÇA ALGUÉM', description: `MEMORIZE O NOME ${person.gender === 'm' ? 'DELE' : 'DELA'}:`,
                data: { ...person, name: person.name }, icon: Smile, color: 'bg-pink-100', textColor: 'text-pink-800'
            };
        }
        case 'difference': {
            const icons = await contentService.getIcons(2);
            const icon = icons[0];
            const odd = icons[1];
            return {
                type: 'difference', title: 'O Diferente', description: 'Toque no que NÃO é igual aos outros:',
                data: { icon, odd }, icon: Shapes, color: 'bg-slate-100', textColor: 'text-slate-800'
            };
        }
        case 'detail': {
            const pairs = [
                { main: 'Q', target: 'O' },
                { main: 'M', target: 'N' },
                { main: 'E', target: 'F' },
                { main: 'B', target: '8' },
                { main: 'S', target: '5' },
                { main: 'V', target: 'W' },
                { main: 'G', target: 'C' },
                { main: 'X', target: 'K' }
            ];
            const pair = pairs[Math.floor(Math.random() * pairs.length)];
            const gridSize = scaledDiff > 8 ? 5 : 4;

            return {
                type: 'detail',
                title: 'Olho de Águia',
                description: `Encontre o ${pair.target} entre os ${pair.main}s:`,
                data: { ...pair, gridSize },
                icon: Search,
                color: 'bg-indigo-100',
                textColor: 'text-indigo-800'
            };
        }
        case 'syllables': {
            const items = await contentService.getSyllables(1);
            const item = items[0];
            return {
                type: 'syllables', title: 'Sílabas', description: `Quantas SÍLABAS tem esta palavra?`,
                data: { q: item.w, answer: item.count.toString(), options: ['1', '2', '3', '4'].sort() },
                icon: Type, color: 'bg-blue-100', textColor: 'text-blue-800'
            };
        }
        case 'rhymes': {
            const items = await contentService.getRhymes(1);
            const item = items[0];
            return {
                type: 'rhymes', title: 'Rimas', description: `O que rima com esta palavra?`,
                data: { q: item.w, answer: item.r, options: shuffle([item.r, ...item.o]) },
                icon: Brain, color: 'bg-pink-100', textColor: 'text-pink-800'
            };
        }
        case 'math_ops': {
            const items = await contentService.getMathOps(1);
            const item = items[0];
            return {
                type: 'math_ops', title: 'Operação', description: `Qual o sinal correto?`,
                data: { q: `${item.n1} ? ${item.n2} = ${item.res}`, answer: item.op, options: ['+', '-', 'x', '/'] },
                icon: Calculator, color: 'bg-amber-100', textColor: 'text-amber-800'
            };
        }
        case 'vowels': {
            const word = await contentService.getWord(5);
            const count = word.match(/[AEIOUÁÉÍÓÚ]/g)?.length || 0;
            return {
                type: 'vowels', title: 'Vogais', description: `Quantas VOGAIS tem esta palavra?`,
                data: { q: word, answer: count.toString(), options: ['1', '2', '3', '4'].sort() },
                icon: Type, color: 'bg-emerald-100', textColor: 'text-emerald-800'
            };
        }
        case 'initial_letter': {
            const word = await contentService.getWord(5);
            const initial = word[0];
            const others = ['A', 'B', 'C', 'D', 'E'].filter(l => l !== initial).slice(0, 3);
            return {
                type: 'initial_letter', title: 'Letra Inicial', description: `Qual a PRIMEIRA letra de:`,
                data: { q: word, answer: initial, options: [initial, ...others].sort() },
                icon: Type, color: 'bg-purple-100', textColor: 'text-purple-800'
            };
        }
        case 'money': {
            const v1 = [1, 5, 10][Math.floor(Math.random() * 3)];
            const v2 = [1, 5, 10][Math.floor(Math.random() * 3)];
            const total = v1 + v2;
            return {
                type: 'money', title: 'Dinheiro', description: `Quanto tem no total?`,
                data: { q: `🪙${v1} + 🪙${v2}`, answer: `R$ ${total}`, options: [`R$ ${total}`, `R$ ${total + 2}`, `R$ ${total - 1}`, `R$ ${total + 5}`].sort() },
                icon: Coins, color: 'bg-yellow-100', textColor: 'text-yellow-800'
            };
        }
        case 'categories_item': {
            const cats = await contentService.getCategories(4);
            const targetCat = cats[0];
            const item = targetCat.items[0];
            const uniqueOtherTitles = cats.slice(1).map(c => c.title);

            return {
                type: 'categories_item', title: 'CATEGORIAS', description: `Essa palavra pertence a qual grupo?`,
                data: { q: item, answer: targetCat.title, options: shuffle([targetCat.title, ...uniqueOtherTitles]) },
                icon: Grid, color: 'bg-orange-100', textColor: 'text-orange-800'
            };
        }
        case 'opposites_list': {
            const items = await contentService.getAntonyms(4);
            const item = items[0];
            const others = items.slice(1).map(i => i.a);

            return {
                type: 'opposites_list', title: 'Antônimos', description: `Qual é o OPOSTO desta palavra?`,
                data: { q: item.w, answer: item.a, options: shuffle([item.a, ...others]) },
                icon: Brain, color: 'bg-slate-100', textColor: 'text-slate-800'
            };
        }
        case 'alphabetical': {
            const items = await contentService.getWords(3, 3);
            const sorted = [...items].sort();
            return {
                type: 'alphabetical', title: 'Alfabeto', description: `Qual palavra vem PRIMEIRO no dicionário?`,
                data: { q: items.join(' ou '), answer: sorted[0], options: sorted },
                icon: ArrowDown, color: 'bg-cyan-100', textColor: 'text-cyan-800'
            };
        }
        case 'missing_letter': {
            const word = await contentService.getWord(4);
            // Hide random index
            const idx = Math.floor(Math.random() * 4);
            const hidden = word[idx];
            const display = word.split('');
            display[idx] = '_';

            // Fetch ALL 4-letter words to validate options
            const allWords = await contentService.getWords(500, 4); // Get a large sample
            const allWordsSet = new Set(allWords.map(w => w.toUpperCase()));

            // Generate wrong options that DON'T form valid words
            const allLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
            const wrongOptions = [];

            // Try each letter and check if it forms a valid word
            for (const letter of shuffle(allLetters)) {
                if (letter === hidden) continue; // Skip the correct answer

                // Test if this letter would form a valid word
                const testWord = word.split('');
                testWord[idx] = letter;
                const testWordStr = testWord.join('');

                // Only add if it DOESN'T form a valid word
                if (!allWordsSet.has(testWordStr)) {
                    wrongOptions.push(letter);
                }

                // Stop when we have 3 wrong options
                if (wrongOptions.length === 3) break;
            }

            // Fallback: if we couldn't find 3 invalid options, use random letters
            // (This should be rare, but ensures we always have 4 options)
            while (wrongOptions.length < 3) {
                const randomLetter = allLetters[Math.floor(Math.random() * allLetters.length)];
                if (randomLetter !== hidden && !wrongOptions.includes(randomLetter)) {
                    wrongOptions.push(randomLetter);
                }
            }

            // Create final options array with correct answer + 3 wrong options
            const options = shuffle([hidden, ...wrongOptions]);

            return {
                type: 'missing_letter', title: 'Letra que falta', description: `Qual letra completa a palavra?`,
                data: { q: display.join(' '), answer: hidden, options },
                icon: Type, color: 'bg-pink-100', textColor: 'text-pink-800'
            };
        }
        case 'memory_grid': {
            const rawIcons = await contentService.getIcons(20);
            // Ensure unique icons by content
            const uniqueIcons = [...new Set(rawIcons)];
            const numPairs = scaledDiff > 8 ? 8 : (scaledDiff > 4 ? 6 : 4);

            // Ensure enough unique icons
            const selected = shuffle(uniqueIcons).slice(0, numPairs);
            const cards = shuffle([...selected, ...selected]);
            return {
                type: 'memory_grid', title: 'MEMÓRIA', description: 'ENCONTRE OS PARES',
                data: { cards }, icon: Grid, color: 'bg-green-100', textColor: 'text-green-800'
            };
        }
        case 'sudoku': {
            const base = [1, 2, 3, 4];
            const r1 = shuffle(base);
            const r2 = [r1[2], r1[3], r1[0], r1[1]];
            const r3 = [r1[1], r1[0], r1[3], r1[2]];
            const r4 = [r3[2], r3[3], r3[0], r3[1]];
            const solution = [r1, r2, r3, r4];
            const mask = solution.map(row => row.map(() => Math.random() > 0.4 ? 1 : 0));
            if (mask.flat().every(v => v === 1)) mask[0][0] = 0;

            return {
                type: 'sudoku', title: 'SUDOKU JR', description: 'PREENCHA SEM REPETIR NA LINHA E COLUNA',
                data: { solution, mask }, icon: Hash, color: 'bg-indigo-100', textColor: 'text-indigo-800'
            };
        }
        case 'simon': {
            const colors = ['red', 'green', 'blue', 'yellow'];
            const length = 3 + Math.floor(scaledDiff / 3);
            const sequence = Array.from({ length }, () => colors[Math.floor(Math.random() * 4)]);
            return {
                type: 'simon', title: 'MEMÓRIA VISUAL', description: 'REPITA A SEQUÊNCIA DE CORES',
                data: { sequence }, icon: Zap, color: 'bg-yellow-100', textColor: 'text-yellow-800'
            };
        }
        case 'grid_search': {
            const size = 6;
            const target = 'X';
            const distractors = ['Y', 'K', 'H', 'N', 'M', 'W', 'Z'];
            const totalCells = size * size;
            const grid = Array.from({ length: totalCells }, () => distractors[Math.floor(Math.random() * distractors.length)]);
            const numTargets = 3 + Math.floor(Math.random() * 3);
            for (let i = 0; i < numTargets; i++) {
                let idx;
                do { idx = Math.floor(Math.random() * totalCells); } while (grid[idx] === target);
                grid[idx] = target;
            }

            return {
                type: 'grid_search', title: 'CAÇA-LETRAS', description: `ENCONTRE TODOS OS "${target}"`,
                data: { grid, target, size, numTargets }, icon: Search, color: 'bg-red-100', textColor: 'text-red-800'
            };
        }
        case 'anagram': {
            const word = await contentService.getWord(5);
            return {
                type: 'anagram', title: 'ANAGRAMA', description: 'DESEMBARALHE A PALAVRA',
                data: { word, scrambled: shuffle(word.split('')) }, icon: Type, color: 'bg-pink-100', textColor: 'text-pink-800'
            };
        }
        case 'symbol_math': {
            const items = [{ i: '🍎', v: Math.floor(Math.random() * 5) + 1 }, { i: '🍌', v: Math.floor(Math.random() * 5) + 1 }, { i: '🍇', v: Math.floor(Math.random() * 5) + 1 }];
            const sel = shuffle(items).slice(0, 2);
            const ans = sel[0].v + sel[1].v;
            return {
                type: 'symbol_math', title: 'SÍMBOLOS', description: 'DESCUBRA O VALOR E SOME:',
                data: { items: sel, answer: ans, options: shuffle([ans, ans + 1, ans + 2, Math.max(1, ans - 1)]) },
                icon: Calculator, color: 'bg-indigo-100', textColor: 'text-indigo-800'
            };
        }
        case 'number_pyramid': {
            const base = [Math.floor(Math.random() * 5) + 1, Math.floor(Math.random() * 5) + 1, Math.floor(Math.random() * 5) + 1];
            const mid = [base[0] + base[1], base[1] + base[2]];
            const top = mid[0] + mid[1];
            return {
                type: 'number_pyramid', title: 'PIRÂMIDE', description: 'QUAL NÚMERO VAI NO TOPO?',
                data: { base, mid, top, answer: top, options: shuffle([top, top + 2, top - 2, top + 5]) },
                icon: Grid, color: 'bg-amber-100', textColor: 'text-amber-800'
            };
        }
        case 'speed_numbers': {
            const max = 9 + Math.floor(scaledDiff / 2);
            const nums = shuffle(Array.from({ length: max }, (_, i) => i + 1));
            return {
                type: 'speed_numbers', title: 'VELOCIDADE', description: 'TOQUE EM ORDEM: 1, 2, 3...',
                data: { nums, max }, icon: Zap, color: 'bg-red-100', textColor: 'text-red-800'
            };
        }
        case 'rotation_match': {
            const icons = ['✈️', '🚗', '✂️', '🔑', '👞', '👓'];
            const icon = icons[Math.floor(Math.random() * icons.length)];
            const isMatch = Math.random() > 0.5;
            const rot = [90, 180, 270][Math.floor(Math.random() * 3)];
            const otherIcon = icons.filter(i => i !== icon)[Math.floor(Math.random() * (icons.length - 1))];
            return {
                type: 'rotation_match', title: 'ROTAÇÃO', description: 'OS OBJETOS SÃO IGUAIS?',
                data: { icon1: icon, icon2: isMatch ? icon : otherIcon, rot, isMatch },
                icon: RotateCcw, color: 'bg-blue-100', textColor: 'text-blue-800'
            };
        }
        case 'track_object': {
            return {
                type: 'track_object', title: 'ACOMPANHE', description: 'SIGA A ESTRELA ⭐',
                data: { speed: 1000 - (scaledDiff * 30) }, icon: Eye, color: 'bg-emerald-100', textColor: 'text-emerald-800'
            };
        }
        case 'matrix_reasoning': {
            const shapes = ['🔴', '🟦', '🔺', '⭐'];
            const s1 = shapes[Math.floor(Math.random() * shapes.length)];
            const s2 = shapes.filter(s => s !== s1)[Math.floor(Math.random() * (shapes.length - 1))];
            const grid = [s1, s2, s1, '?'];
            return {
                type: 'matrix_reasoning', title: 'LÓGICA', description: 'COMPLETE O PADRÃO',
                data: { grid, answer: s2, options: shuffle([s1, s2]) },
                icon: Grid, color: 'bg-purple-100', textColor: 'text-purple-800'
            };
        }
        case 'dress_up': {
            const scenarios = ['SUNNY', 'COLD', 'RAINY', 'PARTY', 'SLEEP'];
            const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
            return {
                type: 'dress_up',
                title: 'VISTA-SE',
                description: 'ESCOLHA AS ROUPAS CERTAS.',
                data: { scenario },
                icon: Shirt,
                color: 'bg-blue-100',
                textColor: 'text-blue-800'
            };
        }
        case 'find_difference': {
            let gridSize = 3;
            let numDifferences = 3;

            if (difficulty === 'medium') {
                gridSize = 4;
                numDifferences = 5;
            } else if (difficulty === 'hard') {
                gridSize = 5;
                numDifferences = 7;
            }

            return {
                type: 'find_difference',
                title: 'JOGO DOS ERROS',
                description: `ENCONTRE AS ${numDifferences} DIFERENÇAS`,
                data: { gridSize, numDifferences },
                icon: Eye,
                color: 'bg-indigo-100',
                textColor: 'text-indigo-800'
            };
        }
        case 'crossword': {
            const templates = {
                easy: [
                    {
                        gridSize: 4,
                        words: [
                            { num: 1, word: 'SOL', row: 0, col: 0, direction: 'H', hint: 'Brilha no céu durante o dia' },
                            { num: 2, word: 'SALA', row: 0, col: 0, direction: 'V', hint: 'Lugar de assistir TV na casa' }
                        ]
                    },
                    {
                        gridSize: 4,
                        words: [
                            { num: 1, word: 'PAI', row: 1, col: 0, direction: 'H', hint: 'Homem que tem filhos' },
                            { num: 2, word: 'CASA', row: 0, col: 1, direction: 'V', hint: 'Onde moramos' }
                        ]
                    }
                ],
                medium: [
                    {
                        gridSize: 6,
                        words: [
                            { num: 1, word: 'FELIZ', row: 2, col: 0, direction: 'H', hint: 'O contrário de triste' },
                            { num: 2, word: 'GALO', row: 0, col: 2, direction: 'V', hint: 'Ave que canta de manhã' },
                            { num: 3, word: 'AZUL', row: 2, col: 4, direction: 'V', hint: 'Cor do céu limpo' }
                        ]
                    }
                ],
                hard: [
                    {
                        gridSize: 8,
                        words: [
                            { num: 1, word: 'BANANA', row: 1, col: 1, direction: 'H', hint: 'Fruta amarela querida pelos macacos' },
                            { num: 2, word: 'BOLA', row: 1, col: 1, direction: 'V', hint: 'Usada para jogar futebol' },
                            { num: 3, word: 'NAVIO', row: 1, col: 3, direction: 'V', hint: 'Meio de transporte marinho' },
                            { num: 4, word: 'AMIZADE', row: 4, col: 1, direction: 'H', hint: 'Sentimento entre bons amigos' }
                        ]
                    }
                ]
            };

            const difficultyLevel = difficulty === 'hard' ? 'hard' : (difficulty === 'medium' ? 'medium' : 'easy');
            const selectedTemplates = templates[difficultyLevel];
            const template = selectedTemplates[Math.floor(Math.random() * selectedTemplates.length)];

            return {
                type: 'crossword',
                title: 'PALAVRAS CRUZADAS',
                description: 'PREENCHA A GRADE COM AS PALAVRAS',
                data: template,
                icon: Type,
                color: 'bg-yellow-100',
                textColor: 'text-yellow-800'
            };
        }
        default:
            return null;
    }
};

export const getDayPlan = (day) => {
    const cycle = Math.floor((day - 1) / 30);

    // Jogos que são considerados muito fáceis e devem ficar apenas no bloco 1 (1-10)
    const easyOnly = ['odd_even', 'directions', 'counting', 'colors', 'difference', 'initial_letter', 'logic', 'rotation_match', 'patterns', 'money', 'sorting'];

    // Jogos que podem escalar ou são mais complexos por natureza
    const generalPool = [
        'memory', 'calc', 'sequence', 'spatial', 'focus', 'ordering', 'words',
        'antonyms', 'associations', 'time', 'faces', 'detail',
        'syllables', 'rhymes', 'math_ops', 'vowels', 'categories_item', 'opposites_list', 'alphabetical', 'missing_letter',
        'memory_grid', 'sudoku', 'simon', 'grid_search', 'anagram',
        'symbol_math', 'number_pyramid', 'speed_numbers', 'track_object', 'matrix_reasoning', 'dress_up', 'find_difference', 'crossword'
    ];

    const shuffledEasy = shuffle(easyOnly);
    const shuffledGeneral = shuffle(generalPool);

    const session = [];

    // 1. Bloco Fácil (1-10): Mistura alguns super fáceis com o início do general
    // Garantimos que 'odd_even' estará aqui
    const firstBlockTypes = shuffle([
        ...shuffledEasy,
        ...shuffledGeneral.slice(0, 10 - shuffledEasy.length)
    ]);

    for (let i = 0; i < 10; i++) {
        session.push({ type: firstBlockTypes[i], difficulty: 'easy', cycle });
    }

    // 2. Bloco Médio (11-20): Apenas da general pool, escalado
    const mediumPool = shuffledGeneral.slice(10, 20);
    for (let i = 0; i < 10; i++) {
        session.push({ type: mediumPool[i], difficulty: 'medium', cycle });
    }

    // 3. Bloco Difícil (21-30): Apenas da general pool, nível hard
    const hardPool = shuffledGeneral.slice(20, 30);
    for (let i = 0; i < 10; i++) {
        session.push({ type: hardPool[i], difficulty: 'hard', cycle });
    }

    return session;
};
