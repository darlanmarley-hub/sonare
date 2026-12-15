import React, { useState } from 'react';
import { Lock, LogOut, Mail, ShieldAlert } from 'lucide-react';
import type { CloudSubscription } from '../lib/supabaseSync';

interface AuthGateProps {
  loadingInitial: boolean;
  isAuthenticated: boolean;
  recoveryMode: boolean;
  subscription: CloudSubscription | null;
  email: string;
  password: string;
  newPassword: string;
  authLoading: boolean;
  authError: string | null;
  authMessage: string | null;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onNewPasswordChange: (value: string) => void;
  onSignIn: () => void;
  onSignUp: () => void;
  onResetPassword: () => void;
  onUpdatePassword: () => void;
  onSignOut: () => void;
  children: React.ReactNode;
}

/**
 * Protects app routes when Supabase is configured:
 * - Shows loading state while restoring session
 * - Shows password recovery form during PASSWORD_RECOVERY
 * - Shows login/signup screen when unauthenticated
 * - Blocks refunded/canceled/expired plans
 */
export const AuthGate: React.FC<AuthGateProps> = ({
  loadingInitial,
  isAuthenticated,
  recoveryMode,
  subscription,
  email,
  password,
  newPassword,
  authLoading,
  authError,
  authMessage,
  onEmailChange,
  onPasswordChange,
  onNewPasswordChange,
  onSignIn,
  onSignUp,
  onResetPassword,
  onUpdatePassword,
  onSignOut,
  children,
}) => {
  const [mountTimeMs] = useState<number>(() => Date.now());

  if (loadingInitial) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 flex items-center justify-center p-6">
        <div className="text-sm text-slate-400 animate-pulse">Verificando sessão...</div>
      </div>
    );
  }

  if (recoveryMode) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
          <div className="flex items-center gap-3">
            <img src="/pwa-192x192.png" alt="Sonare" className="w-10 h-10 rounded-xl" />
            <div>
              <h1 className="text-base font-bold text-white">Definir nova senha</h1>
              <p className="text-xs text-slate-400">Sonare — Método Digital de Sopros</p>
            </div>
          </div>

          <input
            type="password"
            value={newPassword}
            onChange={(e) => onNewPasswordChange(e.target.value)}
            placeholder="Nova senha (mín. 6 caracteres)"
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {authError && <p className="text-xs text-rose-300">{authError}</p>}
          {authMessage && <p className="text-xs text-emerald-300">{authMessage}</p>}

          <button
            type="button"
            disabled={authLoading}
            onClick={onUpdatePassword}
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-sm font-semibold text-white cursor-pointer"
          >
            Salvar nova senha
          </button>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
          <div className="flex items-center gap-3">
            <img src="/pwa-192x192.png" alt="Sonare" className="w-10 h-10 rounded-xl" />
            <div>
              <h1 className="text-base font-bold text-white">Entrar no Sonare</h1>
              <p className="text-xs text-slate-400">Sua prática. Sua evolução. Sua música</p>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="email"
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
                placeholder="Seu e-mail"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="password"
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
                placeholder="Sua senha"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {authError && <p className="text-xs text-rose-300">{authError}</p>}
          {authMessage && <p className="text-xs text-emerald-300">{authMessage}</p>}

          <div className="space-y-2">
            <button
              type="button"
              disabled={authLoading}
              onClick={onSignIn}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-sm font-semibold text-white cursor-pointer"
            >
              Entrar
            </button>
            <button
              type="button"
              disabled={authLoading}
              onClick={onSignUp}
              className="w-full py-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-xs font-semibold text-slate-200 cursor-pointer"
            >
              Criar conta
            </button>
          </div>

          <button
            type="button"
            disabled={authLoading}
            onClick={onResetPassword}
            className="w-full text-center text-xs text-indigo-300 hover:text-indigo-200 underline cursor-pointer"
          >
            Esqueci minha senha
          </button>
        </div>
      </div>
    );
  }

  const isExpiredAnnual =
    subscription?.plano_id === 'anual' &&
    subscription.data_final !== null &&
    new Date(subscription.data_final).getTime() < mountTimeMs;

  const isBlockedPlan =
    subscription !== null &&
    (subscription.status !== 'ativo' || isExpiredAnnual);

  if (isBlockedPlan) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-slate-900 border border-rose-500/30 rounded-2xl p-6 space-y-4 text-center shadow-2xl">
          <ShieldAlert className="w-10 h-10 text-rose-400 mx-auto" />
          <div className="space-y-1">
            <h1 className="text-base font-bold text-white">
              {subscription.status === 'reembolsado'
                ? 'Acesso reembolsado'
                : 'Assinatura inativa'}
            </h1>
            <p className="text-xs text-slate-400">
              {subscription.status === 'reembolsado'
                ? 'Esta conta teve o acesso encerrado automaticamente após reembolso.'
                : 'Sua assinatura anual expirou ou foi cancelada.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onSignOut}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sair da conta</span>
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
