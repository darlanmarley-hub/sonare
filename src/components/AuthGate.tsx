import React, { useState } from 'react';
import { Eye, EyeOff, Globe, KeyRound, Lock, LogOut, Mail, ShieldAlert } from 'lucide-react';
import type { CloudSubscription } from '../lib/supabaseSync';
import {
  AUTH_TRANSLATIONS,
  LANGUAGE_OPTIONS,
  type LanguageId,
} from '../i18n/translations';

interface AuthGateProps {
  loadingInitial: boolean;
  isAuthenticated: boolean;
  kickedByOtherDevice?: boolean;
  kickedEmail?: string | null;
  recoveryMode: boolean;
  subscription: CloudSubscription | null;
  lang?: LanguageId;
  onLanguageChange?: (lang: LanguageId) => void;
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
  onReconnectHere?: () => void;
  onValidateAccess: (purchaseEmail: string) => Promise<void>;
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
  kickedByOtherDevice = false,
  kickedEmail = null,
  recoveryMode,
  subscription,
  lang = 'pt',
  onLanguageChange,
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
  onReconnectHere,
  onValidateAccess,
  onResetPassword,
  onUpdatePassword,
  onSignOut,
  children,
}) => {
  const [mountTimeMs] = useState<number>(() => Date.now());
  const [showForgotBox, setShowForgotBox] = useState<boolean>(false);
  const [showValidateBox, setShowValidateBox] = useState<boolean>(false);
  const [validateEmail, setValidateEmail] = useState<string>('');
  const [forgotEmail, setForgotEmail] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showNewPassword, setShowNewPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [showLoginPassword, setShowLoginPassword] = useState<boolean>(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const t = AUTH_TRANSLATIONS[lang];

  if (loadingInitial) {
    return (
      <div className="min-h-[100dvh] w-full overflow-x-hidden bg-slate-950 text-slate-200 flex items-center justify-center p-4">
        <div className="text-sm text-slate-400 animate-pulse">{t.checkingSession}</div>
      </div>
    );
  }

  if (recoveryMode) {
    const handleSavePassword = () => {
      if (newPassword !== confirmPassword) {
        setLocalError(t.passwordsMismatch);
        return;
      }
      setLocalError(null);
      onUpdatePassword();
    };

    return (
      <div className="min-h-[100dvh] w-full overflow-x-hidden bg-slate-950 text-slate-100 flex items-center justify-center px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
          <div className="flex items-center gap-3">
            <img src="/pwa-192x192.png" alt="Sonare" className="w-10 h-10 rounded-xl" />
            <div>
              <h1 className="text-base font-bold text-white">{t.resetPasswordTitle}</h1>
              <p className="text-xs text-slate-400">{t.resetPasswordDesc}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type={showNewPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => {
                  setLocalError(null);
                  onNewPasswordChange(e.target.value);
                }}
                placeholder={t.newPasswordPlaceholder}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-10 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword((v) => !v)}
                aria-label={showNewPassword ? t.hidePassword : t.showPassword}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => {
                  setLocalError(null);
                  setConfirmPassword(e.target.value);
                }}
                placeholder={t.repeatPasswordPlaceholder}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-10 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((v) => !v)}
                aria-label={showConfirmPassword ? t.hidePassword : t.showPassword}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {(localError || authError) && (
            <p className="text-xs text-rose-300">{localError || authError}</p>
          )}
          {authMessage && <p className="text-xs text-emerald-300">{authMessage}</p>}

          <button
            type="button"
            disabled={authLoading}
            onClick={handleSavePassword}
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-sm font-semibold text-white cursor-pointer"
          >
            {t.saveNewPassword}
          </button>
        </div>
      </div>
    );
  }

  if (isAuthenticated && kickedByOtherDevice && onReconnectHere) {
    return (
      <div className="min-h-[100dvh] w-full overflow-x-hidden bg-slate-950 text-slate-100 flex items-center justify-center px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="w-full max-w-md bg-slate-900 border border-amber-500/30 rounded-2xl p-6 space-y-4 shadow-2xl text-center">
          <img
            src="/pwa-192x192.png"
            alt="Sonare"
            className="w-12 h-12 rounded-2xl mx-auto shadow-lg shadow-indigo-600/25"
          />
          <div className="space-y-1">
            <h1 className="text-base font-bold text-white">
              {t.kickedTitle}
            </h1>
            <p className="text-xs text-slate-400">
              {kickedEmail ? `(${kickedEmail}) — ` : ''}{t.kickedDesc}
            </p>
          </div>

          <button
            type="button"
            disabled={authLoading}
            onClick={onReconnectHere}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-sm font-semibold text-white transition-colors cursor-pointer shadow-md"
          >
            {t.reconnectHere}
          </button>

          <button
            type="button"
            onClick={onSignOut}
            className="w-full py-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 cursor-pointer"
          >
            {t.signOutThisAccount}
          </button>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[100dvh] w-full overflow-x-hidden bg-slate-950 text-slate-100 flex items-center justify-center px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="w-full max-w-md space-y-4">
          {onLanguageChange && (
            <div className="flex justify-end">
              <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 focus-within:ring-2 focus-within:ring-indigo-500">
                <Globe className="w-4 h-4 text-indigo-400 shrink-0" />
                <select
                  aria-label="Idioma"
                  value={lang}
                  onChange={(e) => onLanguageChange(e.target.value as LanguageId)}
                  className="bg-slate-900 text-slate-100 text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer pr-1"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Topo: Bem-vindo ao aplicativo web Sonare */}
          <div className="text-center space-y-2.5">
            <img
              src="/pwa-192x192.png"
              alt="Sonare"
              className="w-14 h-14 rounded-2xl mx-auto shadow-lg shadow-indigo-600/25"
            />
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {t.welcomeTitle}
            </h1>
          </div>

          {/* Primeiro acesso / não encontrou o e-mail da Brevo */}
          {!showForgotBox && !showValidateBox && (
            <div className="bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-semibold text-white">{t.firstAccessLead}</span> {t.firstAccessOrMissing}
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowValidateBox(true);
                  setShowForgotBox(false);
                  if (!validateEmail && email) setValidateEmail(email);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white transition-colors cursor-pointer shrink-0 shadow-md"
              >
                {t.validateButton}
              </button>
            </div>
          )}

          {/* Caixa 1: Acesse sua conta / Faça login para acessar */}
          {!showForgotBox && !showValidateBox && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div>
              <h2 className="text-base font-bold text-white">{t.accessAccountTitle}</h2>
              <p className="text-xs text-slate-400 mt-0.5">{t.accessAccountSubtitle}</p>
            </div>

            <div className="space-y-3">
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => onEmailChange(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type={showLoginPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => onPasswordChange(e.target.value)}
                  placeholder={t.passwordPlaceholder}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-10 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword((v) => !v)}
                  aria-label={showLoginPassword ? t.hidePassword : t.showPassword}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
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
              {t.signInButton}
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
                {t.forgotPasswordLink}
              </button>
            </div>
            </div>
          )}

          {/* Caixa 2: Valide seu acesso aqui (quando clicado no botão verde) */}
          {showValidateBox && (
            <div className="space-y-3">
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowValidateBox(false)}
                  className="text-xs text-indigo-300 hover:text-indigo-200 underline cursor-pointer"
                >
                  {t.alreadyHaveLogin}
                </button>
              </div>

              <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 space-y-4 shadow-2xl">
                <div>
                  <h2 className="text-base font-bold text-white">{t.validateButton}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {t.validateBoxDesc}
                  </p>
                </div>

                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={validateEmail}
                    onChange={(e) => setValidateEmail(e.target.value)}
                    placeholder={t.purchaseEmailPlaceholder}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {authError && <p className="text-xs text-rose-300">{authError}</p>}
                {authMessage && <p className="text-xs text-emerald-300">{authMessage}</p>}

                <button
                  type="button"
                  disabled={authLoading}
                  onClick={() => void onValidateAccess(validateEmail)}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-sm font-bold text-white transition-colors cursor-pointer shadow-md"
                >
                  {t.validateEmailButton}
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setShowValidateBox(false)}
                    className="text-xs text-slate-400 hover:text-slate-200 underline cursor-pointer"
                  >
                    {t.backToLogin}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Caixa 3: Somente Recuperação de senha quando clicado em Esqueceu a senha? */}
          {showForgotBox && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-indigo-400" />
                <h2 className="text-base font-bold text-white">{t.recoveryTitle}</h2>
              </div>
              <p className="text-xs text-slate-400">
                {t.recoveryDesc}
              </p>

              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder={t.recoveryEmailPlaceholder}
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
                {t.sendRecoveryEmail}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowForgotBox(false)}
                  className="text-xs text-slate-400 hover:text-slate-200 underline cursor-pointer"
                >
                  {t.backToLogin}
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
      <div className="min-h-[100dvh] w-full overflow-x-hidden bg-slate-950 text-slate-100 flex items-center justify-center px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="w-full max-w-sm bg-slate-900 border border-rose-500/30 rounded-2xl p-6 space-y-4 text-center shadow-2xl">
          <ShieldAlert className="w-10 h-10 text-rose-400 mx-auto" />
          <div className="space-y-1">
            <h1 className="text-base font-bold text-white">
              {subscription.status === 'reembolsado'
                ? t.refundedTitle
                : t.inactiveTitle}
            </h1>
            <p className="text-xs text-slate-400">
              {subscription.status === 'reembolsado'
                ? t.refundedDesc
                : t.inactiveDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={onSignOut}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.signOutButton}</span>
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
