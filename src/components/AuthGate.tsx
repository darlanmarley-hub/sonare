import React, { useState } from 'react';
import { CheckCircle2, KeyRound, Lock, LogOut, Mail, ShieldAlert } from 'lucide-react';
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
  onValidatePurchaseEmail: (purchaseEmail: string) => Promise<void>;
  onResetPassword: (recoveryEmail: string) => Promise<void>;
  onUpdatePassword: () => void;
  onSignOut: () => void;
  children: React.ReactNode;
}

/**
 * Protects app routes when Supabase is configured:
 * - Shows loading state while restoring session
 * - Shows password recovery form during PASSWORD_RECOVERY
 * - Shows Sonare welcome login screen with first-access purchase validation,
 *   account login, and password recovery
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
  onValidatePurchaseEmail,
  onResetPassword,
  onUpdatePassword,
  onSignOut,
  children,
}) => {
  const [mountTimeMs] = useState<number>(() => Date.now());
  const [showValidateBox, setShowValidateBox] = useState<boolean>(false);
  const [purchaseEmail, setPurchaseEmail] = useState<string>('');
  const [showForgotBox, setShowForgotBox] = useState<boolean>(false);
  const [forgotEmail, setForgotEmail] = useState<string>('');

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
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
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
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
        <div className="w-full max-w-md space-y-4">
          {/* Topo: Bem-vindo ao aplicativo web Sonare */}
          <div className="text-center space-y-2.5">
            <img
              src="/pwa-192x192.png"
              alt="Sonare"
              className="w-14 h-14 rounded-2xl mx-auto shadow-lg shadow-indigo-600/25"
            />
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Bem-vindo ao aplicativo web Sonare
            </h1>
          </div>

          {/* Caixa 1: Primeiro acesso ou comprou agora? (ou Já possui login e senha? quando em validação) */}
          {!showForgotBox && (
          <div className="bg-slate-900/90 border border-indigo-500/30 rounded-2xl p-4 space-y-3 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-medium text-slate-200">
                {showValidateBox
                  ? 'Já possui login e senha?'
                  : 'Primeiro acesso ou comprou agora?'}
              </span>
              <button
                type="button"
                onClick={() => setShowValidateBox((v) => !v)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold text-white transition-colors cursor-pointer shrink-0 shadow-sm ${
                  showValidateBox
                    ? 'bg-indigo-600 hover:bg-indigo-500'
                    : 'bg-emerald-600 hover:bg-emerald-500'
                }`}
              >
                {showValidateBox ? 'Faça login' : 'Valide seu acesso aqui'}
              </button>
            </div>

            {showValidateBox && (
              <div className="pt-3 border-t border-slate-800 space-y-2.5">
                <div>
                  <h2 className="text-sm font-bold text-white">Valide seu acesso aqui</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Informe o e-mail usado na compra para validar o seu acesso
                  </p>
                </div>

                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={purchaseEmail}
                    onChange={(e) => setPurchaseEmail(e.target.value)}
                    placeholder="E-mail usado na compra"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {authError && <p className="text-xs text-rose-300">{authError}</p>}
                {authMessage && <p className="text-xs text-emerald-300">{authMessage}</p>}

                <button
                  type="button"
                  disabled={authLoading}
                  onClick={() => void onValidatePurchaseEmail(purchaseEmail)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Validar e-mail de compra</span>
                </button>
              </div>
            )}
          </div>
          )}

          {/* Caixa 2: Acesse sua conta / Faça login para acessar (oculta quando Valide seu acesso aqui ou Esqueceu a senha está aberto) */}
          {!showValidateBox && !showForgotBox && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div>
              <h2 className="text-base font-bold text-white">Acesse sua conta</h2>
              <p className="text-xs text-slate-400 mt-0.5">Faça login para acessar</p>
            </div>

            <div className="space-y-3">
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => onEmailChange(e.target.value)}
                  placeholder="E-mail"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => onPasswordChange(e.target.value)}
                  placeholder="Senha"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {authError && <p className="text-xs text-rose-300">{authError}</p>}
            {authMessage && <p className="text-xs text-emerald-300">{authMessage}</p>}

            <button
              type="button"
              disabled={authLoading}
              onClick={onSignIn}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-sm font-semibold text-white transition-colors cursor-pointer shadow-md"
            >
              Entrar
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => {
                  setShowForgotBox(true);
                  if (!forgotEmail && email) setForgotEmail(email);
                }}
                className="text-xs text-indigo-300 hover:text-indigo-200 underline cursor-pointer"
              >
                Esqueceu a senha?
              </button>
            </div>
            </div>
          )}

          {/* Caixa 3: Somente Recuperação de senha quando clicado em Esqueceu a senha? */}
          {showForgotBox && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-indigo-400" />
                <h2 className="text-base font-bold text-white">Recuperação de senha</h2>
              </div>
              <p className="text-xs text-slate-400">
                Informe o e-mail da sua conta para receber o link de redefinição.
              </p>

              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="Digite o e-mail da sua conta"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {authError && <p className="text-xs text-rose-300">{authError}</p>}
              {authMessage && <p className="text-xs text-emerald-300">{authMessage}</p>}

              <button
                type="button"
                disabled={authLoading}
                onClick={() => void onResetPassword(forgotEmail)}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-sm font-semibold text-white cursor-pointer"
              >
                Enviar e-mail de recuperação
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowForgotBox(false)}
                  className="text-xs text-slate-400 hover:text-slate-200 underline cursor-pointer"
                >
                  Voltar para o login
                </button>
              </div>
            </div>
          )}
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
