import React, { useState, useEffect, useRef } from 'react';
import {
    ShoppingBag, Calculator, Shapes, CheckCircle, Trophy, Home, ArrowRight,
    Smile, Meh, Frown, Brain, Info, Calendar, Star, Coins,
    Clock, ArrowUp, ArrowDown, Search, Grid, Move, Type, Palette,
    Zap
} from 'lucide-react';

// --- BANCOS DE DADOS & UTILITÁRIOS ---

const WORDS = {
    3: ['SOL', 'LUZ', 'PÃO', 'GOL', 'MAR', 'SAL', 'COR', 'LAR', 'GÁS', 'UVA', 'CÉU', 'MEL', 'OVO', 'REI', 'MÃO', 'PÉ', 'BOI', 'SÓS', 'VÓS', 'NÓS'],
    4: ['CASA', 'GATO', 'VIDA', 'AMOR', 'BOLO', 'FOGO', 'ÁGUA', 'MESA', 'VOS', 'LUAR', 'AUTO', 'DADO', 'LEÃO', 'PEIX', 'RODA', 'SINO', 'VELA', 'VILA', 'SAPO', 'LAGO'],
    5: ['PORTA', 'LIVRO', 'PAPEL', 'NAVIO', 'FESTA', 'MUNDO', 'TERRA', 'CHUVA', 'CARTA', 'CHAVE', 'COFRE', 'FORNO', 'GRADE', 'HARPA', 'ÍNDIO', 'JANTA', 'LIMÃO', 'METAL', 'NUVEM', 'PEDRA']
};

const CATEGORIES = {
    living: { title: 'VIVO', items: ['GATO', 'CACHORRO', 'FLOR', 'ÁRVORE', 'PÁSSARO', 'PEIXE', 'MENINO', 'ABELHA', 'LEÃO', 'TIGRE', 'CAVALO', 'BORBOLETA', 'PLANTA', 'GALO', 'VACA', 'GAFANHOTO'] },
    obj: { title: 'OBJETO', items: ['PEDRA', 'GARFO', 'MESA', 'CARRO', 'LIVRO', 'SAPATO', 'CANETA', 'CADEIRA', 'RELÓGIO', 'MARTELO', 'TELEFONE', 'GARRAFA', 'TESOURA', 'CHAVE', 'RÁDIO', 'LÂMPADA'] },
    edible: { title: 'ALIMENTO', items: ['MAÇÃ', 'PÃO', 'BOLO', 'ARROZ', 'SUCO', 'OVO', 'LEITE', 'QUEIJO', 'BANANA', 'CARNE', 'PEIXE', 'SOPA', 'UVA', 'PERA', 'MILHO', 'MEL'] },
    inedible: { title: 'OBJETO', items: ['TIJOLO', 'VIDRO', 'TELEFONE', 'PAPEL', 'MOEDA', 'PREGO', 'LÁPIS', 'CINZA', 'AREIA', 'FERRO', 'CIMENTO', 'PLÁSTICO', 'PAPELÃO', 'FIO', 'CORDA', 'VASSOURA'] }
};

const ANTONYMS = [
    { w: 'ALTO', a: 'BAIXO' }, { w: 'QUENTE', a: 'FRIO' }, { w: 'CLARO', a: 'ESCURO' },
    { w: 'ABERTO', a: 'FECHADO' }, { w: 'RÁPIDO', a: 'LENTO' }, { w: 'DIA', a: 'NOITE' },
    { w: 'GRANDE', a: 'PEQUENO' }, { w: 'FORTE', a: 'FRACO' }, { w: 'BOM', a: 'MAU' },
    { w: 'DOCE', a: 'AMARGO' }, { w: 'PESADO', a: 'LEVE' }, { w: 'CHEIO', a: 'VAZIO' },
    { w: 'LIMPO', a: 'SUJO' }, { w: 'CARO', a: 'BARATO' }, { w: 'CEDO', a: 'TARDE' }
];

const ASSOCIATIONS = [
    { q: 'PÉ -> SAPATO | MÃO -> ?', a: 'LUVA', o: ['GORRO', 'CINTO', 'MEIA'] },
    { q: 'PÁSSARO -> VOA | PEIXE -> ?', a: 'NADA', o: ['CORRE', 'PULA', 'GRITA'] },
    { q: 'LÂMPADA -> LUZ | TORNEIRA -> ?', a: 'ÁGUA', o: ['FOGO', 'VENTO', 'TERRA'] },
    { q: 'LIVRO -> LER | CAMA -> ?', a: 'DORMIR', o: ['COMER', 'ANDAR', 'BALAR'] },
    { q: 'DENTE -> ESCOVA | CABELO -> ?', a: 'PENTE', o: ['SABÃO', 'CREME', 'TESOURA'] },
    { q: 'CACHORRO -> LATE | GATO -> ?', a: 'MIA', o: ['CANTA', 'FALA', 'UIVA'] },
    { q: 'INVERNO -> FRIO | VERÃO -> ?', a: 'CALOR', o: ['CHUVA', 'NEVE', 'VENTO'] },
    { q: 'MANUAL -> CARRO | REMOS -> ?', a: 'BARCO', o: ['AVIÃO', 'TREM', 'BICICLETA'] },
    { q: 'MÉDICO -> HOSPITAL | PROFESSOR -> ?', a: 'ESCOLA', o: ['TEATRO', 'CINEMA', 'MERCADO'] },
    { q: 'SOL -> DIA | LUA -> ?', a: 'NOITE', o: ['TARDE', 'MANHÃ', 'CREPÚSCULO'] }
];

const RHYMES = [
    { w: 'GATO', r: 'RATO', o: ['BOLO', 'CASA', 'GELO'] },
    { w: 'MÃO', r: 'PÃO', o: ['PÉ', 'DEDO', 'LAR'] },
    { w: 'CASA', r: 'ASA', o: ['PORTA', 'MESA', 'LIVRO'] },
    { w: 'JANELA', r: 'PANELA', o: ['CHÃO', 'TELHADO', 'TETO'] },
    { w: 'CÉU', r: 'VÉU', o: ['MAR', 'SOL', 'LUA'] },
    { w: 'PENTE', r: 'DENTE', o: ['BOCA', 'OLHO', 'NARIZ'] },
    { w: 'BOLA', r: 'MOLA', o: ['CAMPO', 'APITO', 'REDE'] },
    { w: 'SACO', r: 'MACO', o: ['FORNO', 'POTE', 'BALDE'] }
];

const SYLLABLES = [
    { w: 'BANANA', count: 3 }, { w: 'CASA', count: 2 }, { w: 'SOL', count: 1 },
    { w: 'TELEFONE', count: 4 }, { w: 'SAPATO', count: 3 }, { w: 'GATO', count: 2 },
    { w: 'BORBOLETA', count: 4 }, { w: 'MESA', count: 2 }, { w: 'PÃO', count: 1 },
    { w: 'COMPUTADOR', count: 4 }, { w: 'ÁRVORE', count: 3 }, { w: 'PAPEL', count: 2 }
];

const MATH_OPS = [
    { n1: 5, n2: 3, res: 8, op: '+' }, { n1: 10, n2: 4, res: 6, op: '-' },
    { n1: 7, n2: 2, res: 9, op: '+' }, { n1: 4, n2: 2, res: 2, op: '-' },
    { n1: 3, n2: 3, res: 6, op: '+' }, { n1: 8, n2: 5, res: 3, op: '-' },
    { n1: 6, n2: 2, res: 8, op: '+' }, { n1: 9, n2: 3, res: 6, op: '-' },
    { n1: 2, n2: 4, res: 6, op: '+' }, { n1: 5, n2: 5, res: 10, op: '+' }
];

const ICONS = ['⭐', '🍎', '🚗', '🐶', '⚽', '🏠', '⏰', '💡', '☂️', '👓', '🎁', '🚀', '🌈', '🍦', '🎈', '🎨'];

// --- UTILITÁRIOS ---

const shuffle = (array) => {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
};

// Continua no próximo arquivo...
