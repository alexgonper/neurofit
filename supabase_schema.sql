-- TABELA DE PERFIS (Integrada com a Autenticação do Supabase)
CREATE TABLE profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    name TEXT,
    streak INTEGER DEFAULT 0,
    current_day INTEGER DEFAULT 1,
    points INTEGER DEFAULT 0,
    last_played TIMESTAMP
    WITH
        TIME ZONE,
        total_hits INTEGER DEFAULT 0,
        total_misses INTEGER DEFAULT 0,
        updated_at TIMESTAMP
    WITH
        TIME ZONE DEFAULT NOW()
);

-- TABELA DE HISTÓRICO DE TREINO (Resumo do dia)
CREATE TABLE training_history (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    user_id UUID REFERENCES profiles (id) ON DELETE CASCADE,
    day INTEGER NOT NULL,
    hits INTEGER DEFAULT 0,
    misses INTEGER DEFAULT 0,
    score INTEGER DEFAULT 0,
    mood TEXT,
    analysis JSONB,
    created_at TIMESTAMP
    WITH
        TIME ZONE DEFAULT NOW()
);

-- TABELA DE LOGS DETALHADOS (Opicional para análise clínica)
CREATE TABLE exercise_logs (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    history_id UUID REFERENCES training_history (id) ON DELETE CASCADE,
    exercise_type TEXT,
    result TEXT CHECK (result IN ('hit', 'miss')),
    time_taken FLOAT,
    timestamp TIMESTAMP
    WITH
        TIME ZONE DEFAULT NOW()
);

-- NOVAS TABELAS DE CONTEÚDO (MIGRAÇÃO DO SISTEMA INTEIRO)

-- Palavras para jogos de montar palavra/anagramas
CREATE TABLE game_words (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    word TEXT NOT NULL,
    length INTEGER NOT NULL
);

-- Categorias e seus itens (Lógica/O Intruso/Categorias)
CREATE TABLE game_categories (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    key TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL
);

CREATE TABLE game_category_items (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    category_id UUID REFERENCES game_categories (id) ON DELETE CASCADE,
    item TEXT NOT NULL
);

-- Antônimos
CREATE TABLE game_antonyms (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    word TEXT NOT NULL,
    antonym TEXT NOT NULL
);

-- Associações Lógicas
CREATE TABLE game_associations (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    options JSONB NOT NULL
);

-- Rimas
CREATE TABLE game_rhymes (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    word TEXT NOT NULL,
    rhyme TEXT NOT NULL,
    options JSONB NOT NULL
);

-- Sílabas
CREATE TABLE game_syllables (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    word TEXT NOT NULL,
    count INTEGER NOT NULL
);

-- Operações Matemáticas
CREATE TABLE game_math_ops (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    n1 INTEGER,
    n2 INTEGER,
    res INTEGER,
    op TEXT
);

-- Ícones para jogos visuais
CREATE TABLE game_icons (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    icon TEXT NOT NULL
);

-- Listas estáticas (Compras, Caras, etc)
CREATE TABLE game_static_content (
    id UUID DEFAULT gen_random_uuid () PRIMARY KEY,
    type TEXT NOT NULL, -- 'grocery', 'faces'
    content JSONB NOT NULL
);

-- RLS (Row Level Security) - Segurança
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

ALTER TABLE training_history ENABLE ROW LEVEL SECURITY;

ALTER TABLE exercise_logs ENABLE ROW LEVEL SECURITY;

-- Tabelas de Conteúdo são públicas para leitura
ALTER TABLE game_words ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Conteúdo legível por todos" ON game_words FOR
SELECT USING (true);

ALTER TABLE game_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Conteúdo legível por todos" ON game_categories FOR
SELECT USING (true);

ALTER TABLE game_category_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Conteúdo legível por todos" ON game_category_items FOR
SELECT USING (true);

ALTER TABLE game_antonyms ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Conteúdo legível por todos" ON game_antonyms FOR
SELECT USING (true);

ALTER TABLE game_associations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Conteúdo legível por todos" ON game_associations FOR
SELECT USING (true);

ALTER TABLE game_rhymes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Conteúdo legível por todos" ON game_rhymes FOR
SELECT USING (true);

ALTER TABLE game_syllables ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Conteúdo legível por todos" ON game_syllables FOR
SELECT USING (true);

ALTER TABLE game_math_ops ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Conteúdo legível por todos" ON game_math_ops FOR
SELECT USING (true);

ALTER TABLE game_icons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Conteúdo legível por todos" ON game_icons FOR
SELECT USING (true);

ALTER TABLE game_static_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Conteúdo legível por todos" ON game_static_content FOR
SELECT USING (true);

-- Políticas para que o usuário só veja/edite seus próprios dados
CREATE POLICY "Usuários podem ver seu próprio perfil" ON profiles FOR
SELECT USING (auth.uid () = id);

CREATE POLICY "Usuários podem atualizar seu próprio perfil" ON profiles FOR
UPDATE USING (auth.uid () = id);

CREATE POLICY "Usuários podem ver seu histórico" ON training_history FOR
SELECT USING (auth.uid () = user_id);

CREATE POLICY "Usuários podem inserir seu histórico" ON training_history FOR
INSERT
WITH
    CHECK (auth.uid () = user_id);

CREATE POLICY "Usuários podem ver seus logs" ON exercise_logs FOR
SELECT USING (
        EXISTS (
            SELECT 1
            FROM training_history
            WHERE
                training_history.id = exercise_logs.history_id
                AND training_history.user_id = auth.uid ()
        )
    );

CREATE POLICY "Usuários podem inserir seus logs" ON exercise_logs FOR
INSERT
WITH
    CHECK (
        EXISTS (
            SELECT 1
            FROM training_history
            WHERE
                training_history.id = exercise_logs.history_id
                AND training_history.user_id = auth.uid ()
        )
    );

-- Função para criar perfil automaticamente ao registrar novo usuário
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, name)
  VALUES (new.id, new.raw_user_meta_data->>'name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Função para atualizar estatísticas de forma atômica
CREATE OR REPLACE FUNCTION increment_user_stats(
  user_id_param UUID,
  hits_inc INTEGER,
  misses_inc INTEGER,
  points_inc INTEGER,
  new_day INTEGER
)
RETURNS VOID AS $$
BEGIN
  UPDATE profiles
  SET 
    total_hits = total_hits + hits_inc,
    total_misses = total_misses + misses_inc,
    points = points + points_inc,
    current_day = new_day,
    streak = streak + 1,
    last_played = NOW(),
    updated_at = NOW()
  WHERE id = user_id_param;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;