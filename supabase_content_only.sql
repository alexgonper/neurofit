-- NOVAS TABELAS DE CONTEÚDO (MIGRAÇÃO DO SISTEMA INTEIRO)

-- Palavras para jogos de montar palavra/anagramas
CREATE TABLE IF NOT EXISTS game_words (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    word TEXT NOT NULL,
    length INTEGER NOT NULL
);

-- Categorias e seus itens (Lógica/O Intruso/Categorias)
CREATE TABLE IF NOT EXISTS game_categories (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    key TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS game_category_items (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    category_id UUID REFERENCES game_categories (id) ON DELETE CASCADE,
    item TEXT NOT NULL
);

-- Antônimos
CREATE TABLE IF NOT EXISTS game_antonyms (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    word TEXT NOT NULL,
    antonym TEXT NOT NULL
);

-- Associações Lógicas
CREATE TABLE IF NOT EXISTS game_associations (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    options JSONB NOT NULL
);

-- Rimas
CREATE TABLE IF NOT EXISTS game_rhymes (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    word TEXT NOT NULL,
    rhyme TEXT NOT NULL,
    options JSONB NOT NULL
);

-- Sílabas
CREATE TABLE IF NOT EXISTS game_syllables (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    word TEXT NOT NULL,
    count INTEGER NOT NULL
);

-- Operações Matemáticas
CREATE TABLE IF NOT EXISTS game_math_ops (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    n1 INTEGER,
    n2 INTEGER,
    res INTEGER,
    op TEXT
);

-- Ícones para jogos visuais
CREATE TABLE IF NOT EXISTS game_icons (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    icon TEXT NOT NULL
);

-- Listas estáticas (Compras, Caras, etc)
CREATE TABLE IF NOT EXISTS game_static_content (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    type TEXT NOT NULL, -- 'grocery', 'faces'
    content JSONB NOT NULL
);

-- Habilitar RLS e criar políticas (Se não existirem)
ALTER TABLE game_words ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
    CREATE POLICY "Conteúdo legível por todos" ON game_words FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE game_categories ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
    CREATE POLICY "Conteúdo legível por todos" ON game_categories FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE game_category_items ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
    CREATE POLICY "Conteúdo legível por todos" ON game_category_items FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE game_antonyms ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
    CREATE POLICY "Conteúdo legível por todos" ON game_antonyms FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE game_associations ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
    CREATE POLICY "Conteúdo legível por todos" ON game_associations FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE game_rhymes ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
    CREATE POLICY "Conteúdo legível por todos" ON game_rhymes FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE game_syllables ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
    CREATE POLICY "Conteúdo legível por todos" ON game_syllables FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE game_math_ops ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
    CREATE POLICY "Conteúdo legível por todos" ON game_math_ops FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE game_icons ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
    CREATE POLICY "Conteúdo legível por todos" ON game_icons FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE game_static_content ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
    CREATE POLICY "Conteúdo legível por todos" ON game_static_content FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;