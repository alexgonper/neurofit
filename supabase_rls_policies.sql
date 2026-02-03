-- ============================================
-- SCRIPT PARA CONFIGURAR RLS (Row Level Security)
-- Execute este script no SQL Editor do Supabase
-- ============================================

-- 1. HABILITAR RLS em todas as tabelas
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

ALTER TABLE training_history ENABLE ROW LEVEL SECURITY;

ALTER TABLE exercise_logs ENABLE ROW LEVEL SECURITY;

-- 2. POLÍTICAS PARA A TABELA 'profiles'
-- Permitir que usuários vejam e editem apenas seu próprio perfil

-- Política de SELECT (leitura)
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;

CREATE POLICY "Users can view own profile" ON profiles FOR
SELECT USING (auth.uid () = id);

-- Política de INSERT (criação)
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;

CREATE POLICY "Users can insert own profile" ON profiles FOR
INSERT
WITH
    CHECK (auth.uid () = id);

-- Política de UPDATE (atualização)
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;

CREATE POLICY "Users can update own profile" ON profiles FOR
UPDATE USING (auth.uid () = id);

-- 3. POLÍTICAS PARA A TABELA 'training_history'
-- Permitir que usuários vejam e criem apenas seu próprio histórico

-- Política de SELECT (leitura)
DROP POLICY IF EXISTS "Users can view own history" ON training_history;

CREATE POLICY "Users can view own history" ON training_history FOR
SELECT USING (auth.uid () = user_id);

-- Política de INSERT (criação)
DROP POLICY IF EXISTS "Users can insert own history" ON training_history;

CREATE POLICY "Users can insert own history" ON training_history FOR
INSERT
WITH
    CHECK (auth.uid () = user_id);

-- 4. POLÍTICAS PARA A TABELA 'exercise_logs'
-- Permitir que usuários vejam seus próprios logs (via history_id)

-- Política de SELECT (leitura)
DROP POLICY IF EXISTS "Users can view own exercise logs" ON exercise_logs;

CREATE POLICY "Users can view own exercise logs" ON exercise_logs FOR
SELECT USING (
        EXISTS (
            SELECT 1
            FROM training_history
            WHERE
                training_history.id = exercise_logs.history_id
                AND training_history.user_id = auth.uid ()
        )
    );

-- Política de INSERT (criação)
DROP POLICY IF EXISTS "Users can insert own exercise logs" ON exercise_logs;

CREATE POLICY "Users can insert own exercise logs" ON exercise_logs FOR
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

-- 5. POLÍTICAS PARA TABELAS DE CONTEÚDO DO JOGO
-- Estas tabelas devem ser públicas (somente leitura)

-- game_words
ALTER TABLE game_words ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access to game_words" ON game_words;

CREATE POLICY "Public read access to game_words" ON game_words FOR
SELECT USING (true);

-- game_categories
ALTER TABLE game_categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access to game_categories" ON game_categories;

CREATE POLICY "Public read access to game_categories" ON game_categories FOR
SELECT USING (true);

-- game_category_items
ALTER TABLE game_category_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access to game_category_items" ON game_category_items;

CREATE POLICY "Public read access to game_category_items" ON game_category_items FOR
SELECT USING (true);

-- game_antonyms
ALTER TABLE game_antonyms ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access to game_antonyms" ON game_antonyms;

CREATE POLICY "Public read access to game_antonyms" ON game_antonyms FOR
SELECT USING (true);

-- game_associations
ALTER TABLE game_associations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access to game_associations" ON game_associations;

CREATE POLICY "Public read access to game_associations" ON game_associations FOR
SELECT USING (true);

-- game_rhymes
ALTER TABLE game_rhymes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access to game_rhymes" ON game_rhymes;

CREATE POLICY "Public read access to game_rhymes" ON game_rhymes FOR
SELECT USING (true);

-- game_syllables
ALTER TABLE game_syllables ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access to game_syllables" ON game_syllables;

CREATE POLICY "Public read access to game_syllables" ON game_syllables FOR
SELECT USING (true);

-- game_math_ops
ALTER TABLE game_math_ops ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access to game_math_ops" ON game_math_ops;

CREATE POLICY "Public read access to game_math_ops" ON game_math_ops FOR
SELECT USING (true);

-- game_icons
ALTER TABLE game_icons ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access to game_icons" ON game_icons;

CREATE POLICY "Public read access to game_icons" ON game_icons FOR
SELECT USING (true);

-- game_static_content
ALTER TABLE game_static_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access to game_static_content" ON game_static_content;

CREATE POLICY "Public read access to game_static_content" ON game_static_content FOR
SELECT USING (true);

-- ============================================
-- VERIFICAÇÃO: Execute este comando para ver todas as políticas
-- ============================================
-- SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
-- FROM pg_policies
-- WHERE schemaname = 'public'
-- ORDER BY tablename, policyname;