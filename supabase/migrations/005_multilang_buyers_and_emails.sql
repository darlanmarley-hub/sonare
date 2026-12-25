-- Multi-language support: separates buyers into dedicated per-language tables
-- (buyers_pt, buyers_en, buyers_es, buyers_it) and tracks language on profiles and user_plans.

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS language TEXT NOT NULL DEFAULT 'pt'
  CHECK (language IN ('pt', 'en', 'es', 'it'));

ALTER TABLE public.user_plans
  ADD COLUMN IF NOT EXISTS language TEXT NOT NULL DEFAULT 'pt'
  CHECK (language IN ('pt', 'en', 'es', 'it'));

CREATE TABLE IF NOT EXISTS public.buyers_pt (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  display_name TEXT NOT NULL DEFAULT 'Estudante',
  plano_id TEXT NOT NULL CHECK (plano_id IN ('anual', 'vitalicio')),
  status TEXT NOT NULL DEFAULT 'ativo' CHECK (status IN ('ativo', 'reembolsado', 'cancelado', 'expirado')),
  data_inicio TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  data_final TIMESTAMPTZ,
  greenn_transaction_id TEXT,
  provider TEXT NOT NULL DEFAULT 'greenn',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.buyers_en (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  display_name TEXT NOT NULL DEFAULT 'Student',
  plano_id TEXT NOT NULL CHECK (plano_id IN ('anual', 'vitalicio')),
  status TEXT NOT NULL DEFAULT 'ativo' CHECK (status IN ('ativo', 'reembolsado', 'cancelado', 'expirado')),
  data_inicio TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  data_final TIMESTAMPTZ,
  greenn_transaction_id TEXT,
  provider TEXT NOT NULL DEFAULT 'greenn',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.buyers_es (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  display_name TEXT NOT NULL DEFAULT 'Estudiante',
  plano_id TEXT NOT NULL CHECK (plano_id IN ('anual', 'vitalicio')),
  status TEXT NOT NULL DEFAULT 'ativo' CHECK (status IN ('ativo', 'reembolsado', 'cancelado', 'expirado')),
  data_inicio TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  data_final TIMESTAMPTZ,
  greenn_transaction_id TEXT,
  provider TEXT NOT NULL DEFAULT 'greenn',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.buyers_it (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  display_name TEXT NOT NULL DEFAULT 'Studente',
  plano_id TEXT NOT NULL CHECK (plano_id IN ('anual', 'vitalicio')),
  status TEXT NOT NULL DEFAULT 'ativo' CHECK (status IN ('ativo', 'reembolsado', 'cancelado', 'expirado')),
  data_inicio TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  data_final TIMESTAMPTZ,
  greenn_transaction_id TEXT,
  provider TEXT NOT NULL DEFAULT 'greenn',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.buyers_pt ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.buyers_en ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.buyers_es ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.buyers_it ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own buyers_pt row" ON public.buyers_pt;
CREATE POLICY "Users can view own buyers_pt row"
  ON public.buyers_pt FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view own buyers_en row" ON public.buyers_en;
CREATE POLICY "Users can view own buyers_en row"
  ON public.buyers_en FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view own buyers_es row" ON public.buyers_es;
CREATE POLICY "Users can view own buyers_es row"
  ON public.buyers_es FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view own buyers_it row" ON public.buyers_it;
CREATE POLICY "Users can view own buyers_it row"
  ON public.buyers_it FOR SELECT
  USING (auth.uid() = user_id);

GRANT ALL ON TABLE public.buyers_pt, public.buyers_en, public.buyers_es, public.buyers_it TO service_role;
GRANT SELECT ON TABLE public.buyers_pt, public.buyers_en, public.buyers_es, public.buyers_it TO authenticated;
