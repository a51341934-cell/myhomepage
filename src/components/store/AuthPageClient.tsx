'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  Loader2,
  LogOut,
  ShieldCheck,
  ShoppingBag,
  UserCheck,
} from 'lucide-react';
import { CustomerProfile } from '@/types/store';
import { StoreLocale } from '@/lib/store-i18n';
import { validatePassword } from '@/lib/password-policy';
import { formatPhoneNumber, validatePhoneNumber } from '@/lib/validation';
import {
  PasswordRulesIndicator,
  PasswordMatchIndicator,
} from '@/components/PasswordRequirementsChecklist';

interface AuthPageClientProps {
  mode: 'login' | 'signup';
  brandName: string;
  brandSlogan: string;
  logoUrl?: string;
  primaryColor: string;
}

const AUTH_TEXT: Record<
  StoreLocale,
  {
    backHome: string;
    loginTitle: string;
    loginSubtitle: string;
    signupTitle: string;
    signupSubtitle: string;
    identifierLabel: string;
    identifierPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    birthLabel: string;
    genderLabel: string;
    genderNone: string;
    genderMale: string;
    genderFemale: string;
    rememberMe: string;
    termsLabel: string;
    privacyLabel: string;
    marketingLabel: string;
    loginBtn: string;
    signupBtn: string;
    noAccount: string;
    goSignup: string;
    hasAccount: string;
    goLogin: string;
    welcomeTitle: string;
    goShop: string;
    logout: string;
    pointsLabel: string;
    signupDoneTitle: string;
    errEmail: string;
    errPassword: string;
    errMismatch: string;
    errName: string;
    errPhone: string;
    errConsent: string;
    errIdentifier: string;
    errLoginFailed: string;
    errSignupFailed: string;
  }
> = {
  ko: {
    backHome: '쇼핑몰로 돌아가기',
    loginTitle: '로그인',
    loginSubtitle: '이메일 또는 휴대폰 번호로 간편하게 로그인하세요.',
    signupTitle: '회원가입',
    signupSubtitle: '가입 즉시 단골 적립금·스탬프·쿠폰 혜택을 드립니다.',
    identifierLabel: '이메일 또는 휴대폰 번호',
    identifierPlaceholder: 'example@email.com 또는 010-1234-5678',
    emailLabel: '이메일',
    emailPlaceholder: 'example@email.com',
    passwordLabel: '비밀번호',
    passwordPlaceholder: '영문, 숫자, 특수문자 포함 8자 이상',
    confirmPasswordLabel: '비밀번호 확인',
    confirmPasswordPlaceholder: '비밀번호를 한 번 더 입력하세요',
    nameLabel: '이름',
    namePlaceholder: '홍길동',
    phoneLabel: '휴대폰 번호',
    phonePlaceholder: '010-1234-5678',
    birthLabel: '생년월일 (선택)',
    genderLabel: '성별 (선택)',
    genderNone: '선택 안 함',
    genderMale: '남성',
    genderFemale: '여성',
    rememberMe: '로그인 상태 유지',
    termsLabel: '[필수] 이용약관에 동의합니다.',
    privacyLabel: '[필수] 개인정보 수집 및 이용에 동의합니다.',
    marketingLabel: '[선택] 이벤트·쿠폰 문자 알림 수신에 동의합니다.',
    loginBtn: '로그인하기',
    signupBtn: '회원가입 완료',
    noAccount: '아직 회원이 아니신가요?',
    goSignup: '회원가입',
    hasAccount: '이미 계정이 있으신가요?',
    goLogin: '로그인',
    welcomeTitle: '로그인되어 있습니다',
    goShop: '쇼핑몰 구경하기',
    logout: '로그아웃',
    pointsLabel: '보유 적립금',
    signupDoneTitle: '회원가입이 완료되었습니다!',
    errEmail: '올바른 이메일 주소를 입력해 주세요.',
    errPassword: '비밀번호는 영문, 숫자, 특수문자를 포함해 8자 이상이어야 합니다.',
    errMismatch: '비밀번호가 일치하지 않습니다.',
    errName: '이름을 입력해 주세요.',
    errPhone: '올바른 휴대폰 번호를 입력해 주세요. (예: 010-1234-5678)',
    errConsent: '필수 약관(이용약관 및 개인정보 수집·이용)에 동의해 주세요.',
    errIdentifier: '이메일 또는 휴대폰 번호를 입력해 주세요.',
    errLoginFailed: '로그인에 실패했습니다. 입력 정보를 확인해 주세요.',
    errSignupFailed: '회원가입 처리에 실패했습니다.',
  },
  en: {
    backHome: 'Back to Store',
    loginTitle: 'Log In',
    loginSubtitle: 'Sign in with your email address or phone number.',
    signupTitle: 'Sign Up',
    signupSubtitle: 'Join now for member points, stamps, and special coupons.',
    identifierLabel: 'Email or Phone Number',
    identifierPlaceholder: 'example@email.com or 010-1234-5678',
    emailLabel: 'Email',
    emailPlaceholder: 'example@email.com',
    passwordLabel: 'Password',
    passwordPlaceholder: '8+ chars with letters, numbers & symbols',
    confirmPasswordLabel: 'Confirm Password',
    confirmPasswordPlaceholder: 'Re-enter your password',
    nameLabel: 'Full Name',
    namePlaceholder: 'Your name',
    phoneLabel: 'Phone Number',
    phonePlaceholder: '010-1234-5678',
    birthLabel: 'Birth Date (Optional)',
    genderLabel: 'Gender (Optional)',
    genderNone: 'Prefer not to say',
    genderMale: 'Male',
    genderFemale: 'Female',
    rememberMe: 'Keep me signed in',
    termsLabel: '[Required] I agree to the Terms of Service.',
    privacyLabel: '[Required] I agree to the Privacy Policy.',
    marketingLabel: '[Optional] Receive event & coupon SMS updates.',
    loginBtn: 'Log In',
    signupBtn: 'Create Account',
    noAccount: "Don't have an account yet?",
    goSignup: 'Sign Up',
    hasAccount: 'Already have an account?',
    goLogin: 'Log In',
    welcomeTitle: 'You are signed in',
    goShop: 'Browse Store',
    logout: 'Log Out',
    pointsLabel: 'Points',
    signupDoneTitle: 'Welcome! Account Created',
    errEmail: 'Please enter a valid email address.',
    errPassword: 'Password must be at least 8 characters with letters, numbers, and symbols.',
    errMismatch: 'Passwords do not match.',
    errName: 'Please enter your name.',
    errPhone: 'Please enter a valid Korean phone number (e.g. 010-1234-5678).',
    errConsent: 'Please agree to the required Terms and Privacy Policy.',
    errIdentifier: 'Please enter your email or phone number.',
    errLoginFailed: 'Login failed. Please check your credentials.',
    errSignupFailed: 'Registration failed. Please try again.',
  },
  ja: {
    backHome: 'ストアに戻る',
    loginTitle: 'ログイン',
    loginSubtitle: 'メールアドレスまたは電話番号でログインしてください。',
    signupTitle: '会員登録',
    signupSubtitle: '今すぐ登録してポイント・スタンプ・クーポン特典を受け取れます。',
    identifierLabel: 'メールアドレスまたは電話番号',
    identifierPlaceholder: 'example@email.com または 010-1234-5678',
    emailLabel: 'メールアドレス',
    emailPlaceholder: 'example@email.com',
    passwordLabel: 'パスワード',
    passwordPlaceholder: '英字・数字・記号を含む8文字以上',
    confirmPasswordLabel: 'パスワード確認',
    confirmPasswordPlaceholder: 'もう一度パスワードを入力',
    nameLabel: 'お名前',
    namePlaceholder: 'お名前を入力',
    phoneLabel: '電話番号',
    phonePlaceholder: '010-1234-5678',
    birthLabel: '生年月日（任意）',
    genderLabel: '性別（任意）',
    genderNone: '選択しない',
    genderMale: '男性',
    genderFemale: '女性',
    rememberMe: 'ログイン状態を保持',
    termsLabel: '[必須] 利用規約に同意します。',
    privacyLabel: '[必須] 個人情報の収集・利用に同意します。',
    marketingLabel: '[任意] イベント・クーポンの通知を受け取る。',
    loginBtn: 'ログインする',
    signupBtn: '会員登録を完了',
    noAccount: 'アカウントをお持ちでないですか？',
    goSignup: '会員登録',
    hasAccount: 'すでにアカウントをお持ちですか？',
    goLogin: 'ログイン',
    welcomeTitle: 'ログイン中です',
    goShop: 'ストアを見る',
    logout: 'ログアウト',
    pointsLabel: '保有ポイント',
    signupDoneTitle: '会員登録が完了しました！',
    errEmail: '正しいメールアドレスを入力してください。',
    errPassword: 'パスワードは英字・数字・記号を含む8文字以上にしてください。',
    errMismatch: 'パスワードが一致しません。',
    errName: 'お名前を入力してください。',
    errPhone: '正しい電話番号を入力してください。（例: 010-1234-5678）',
    errConsent: '必須規約（利用規約・個人情報）に同意してください。',
    errIdentifier: 'メールアドレスまたは電話番号を入力してください。',
    errLoginFailed: 'ログインに失敗しました。入力内容をご確認ください。',
    errSignupFailed: '会員登録に失敗しました。',
  },
};

export default function AuthPageClient({
  mode,
  brandName,
  brandSlogan,
  logoUrl,
  primaryColor,
}: AuthPageClientProps) {
  const router = useRouter();
  const [locale, setLocale] = useState<StoreLocale>('ko');
  const [checkingSession, setCheckingSession] = useState(true);
  const [sessionCustomer, setSessionCustomer] = useState<CustomerProfile | null>(null);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);

  // 로그인 상태
  const [identifier, setIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPwd, setShowLoginPwd] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // 회원가입 상태
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | ''>('');
  const [termsConsent, setTermsConsent] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [doneMessage, setDoneMessage] = useState('');

  const t = AUTH_TEXT[locale];
  const displayBrand =
    locale === 'en' ? 'Happy Tiger Gukbap' : locale === 'ja' ? '幸せなトラのクッパ' : brandName;
  const displaySlogan =
    locale === 'en'
      ? "You're Missing Out If You Don't Eat Here"
      : locale === 'ja'
        ? 'ここで食べなきゃ損！'
        : brandSlogan;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('store_locale');
      if (saved === 'ko' || saved === 'en' || saved === 'ja') {
        setLocale(saved);
      }
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem('store_locale', locale);
    } catch {}
  }, [locale]);

  useEffect(() => {
    fetch('/api/customer-auth', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (d?.authenticated && d?.customer) {
          setSessionCustomer(d.customer as CustomerProfile);
          setIsSuperAdmin(Boolean(d?.isSuperAdmin));
        }
      })
      .catch(() => {})
      .finally(() => setCheckingSession(false));
  }, []);

  const handleLogout = async () => {
    setBusy(true);
    try {
      await fetch('/api/customer-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' }),
      });
      setSessionCustomer(null);
      setIsSuperAdmin(false);
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError(t.errIdentifier);
      return;
    }
    if (!loginPassword) {
      setError(t.errPassword);
      return;
    }

    setError('');
    setBusy(true);
    try {
      const res = await fetch('/api/customer-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'login',
          identifier: identifier.trim(),
          password: loginPassword,
          rememberMe,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || t.errLoginFailed);
        return;
      }
      setSessionCustomer(data.customer as CustomerProfile);
      setIsSuperAdmin(Boolean(data.isSuperAdmin));
      router.push(data.isSuperAdmin ? '/admin01' : '/');
      router.refresh();
    } catch {
      setError(t.errLoginFailed);
    } finally {
      setBusy(false);
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(t.errEmail);
      return;
    }
    if (!validatePassword(password)) {
      setError(t.errPassword);
      return;
    }
    if (password !== confirmPassword) {
      setError(t.errMismatch);
      return;
    }
    if (!name.trim()) {
      setError(t.errName);
      return;
    }
    if (!validatePhoneNumber(phone)) {
      setError(t.errPhone);
      return;
    }
    if (!termsConsent || !privacyConsent) {
      setError(t.errConsent);
      return;
    }

    setError('');
    setBusy(true);
    try {
      const res = await fetch('/api/customer-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'register',
          email: trimmedEmail,
          password,
          name: name.trim(),
          phone: phone.trim(),
          birth_date: birthDate || null,
          gender,
          marketing_consent: marketingConsent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || t.errSignupFailed);
        return;
      }
      setSessionCustomer(data.customer as CustomerProfile);
      setIsSuperAdmin(Boolean(data.isSuperAdmin));
      setDoneMessage(data.message || t.signupDoneTitle);
    } catch {
      setError(t.errSignupFailed);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-md">
        <div className="mb-6 flex items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.backHome}</span>
          </Link>

          <div
            className="inline-flex shrink-0 items-center rounded-full border border-slate-200 bg-white p-0.5 shadow-2xs"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="ml-1.5 mr-0.5 h-3 w-3 text-slate-400" />
            {(
              [
                { code: 'ko', label: 'KR', title: '한국어' },
                { code: 'en', label: 'EN', title: 'English' },
                { code: 'ja', label: 'JP', title: '日本語' },
              ] as const
            ).map((item) => {
              const active = locale === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  title={item.title}
                  onClick={() => setLocale(item.code)}
                  className={`rounded-full px-2 py-1 text-[11px] font-bold leading-none transition ${
                    active
                      ? 'text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                  style={active ? { backgroundColor: primaryColor } : undefined}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-col items-center text-center">
            {logoUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={logoUrl}
                alt={displayBrand}
                className="mb-3 h-14 w-14 rounded-2xl object-cover shadow-xs"
              />
            ) : (
              <div
                className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-xs"
                style={{ backgroundColor: primaryColor }}
              >
                {displayBrand.slice(0, 1)}
              </div>
            )}
            <p className="text-sm font-bold text-slate-900">{displayBrand}</p>
            <p className="mt-0.5 text-xs text-slate-500">{displaySlogan}</p>
          </div>

          {checkingSession ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          ) : doneMessage ? (
            <div className="space-y-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">{t.signupDoneTitle}</h1>
              <p className="text-sm text-slate-600">{doneMessage}</p>
              {sessionCustomer && (
                <div className="rounded-2xl bg-slate-50 p-4 text-xs text-slate-700">
                  <p className="font-bold text-slate-900">{sessionCustomer.name}</p>
                  <p className="mt-1">{sessionCustomer.email}</p>
                  <p className="mt-1">
                    {t.pointsLabel}: {Number(sessionCustomer.points || 0).toLocaleString()}P
                  </p>
                </div>
              )}
              <Link
                href="/"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                style={{ backgroundColor: primaryColor }}
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{t.goShop}</span>
              </Link>
            </div>
          ) : sessionCustomer ? (
            <div className="space-y-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                {isSuperAdmin ? (
                  <ShieldCheck className="h-7 w-7 text-amber-600" />
                ) : (
                  <UserCheck className="h-7 w-7" />
                )}
              </div>
              <h1 className="text-xl font-bold text-slate-900">
                {isSuperAdmin ? '최고 관리자 로그인됨' : t.welcomeTitle}
              </h1>
              {isSuperAdmin && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  SUPER ADMIN
                </span>
              )}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left text-xs text-slate-700">
                <p className="text-sm font-bold text-slate-900">{sessionCustomer.name}</p>
                {sessionCustomer.email && <p className="mt-1">{sessionCustomer.email}</p>}
                <p className="mt-1">{sessionCustomer.phone}</p>
                <p className="mt-2 font-semibold" style={{ color: primaryColor }}>
                  {t.pointsLabel}: {Number(sessionCustomer.points || 0).toLocaleString()}P
                </p>
              </div>
              <div className="flex flex-col gap-2">
                {isSuperAdmin && (
                  <Link
                    href="/admin01"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-amber-600"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>스토어 관리자실 (/admin01)</span>
                  </Link>
                )}
                <Link
                  href="/"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                  style={{ backgroundColor: primaryColor }}
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{t.goShop}</span>
                </Link>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleLogout}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{t.logout}</span>
                </button>
              </div>
            </div>
          ) : mode === 'login' ? (
            <>
              <div className="mb-6 text-center">
                <h1 className="text-2xl font-bold text-slate-900">{t.loginTitle}</h1>
                <p className="mt-1 text-xs text-slate-500">{t.loginSubtitle}</p>
              </div>

              {error && (
                <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    {t.identifierLabel}
                  </label>
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder={t.identifierPlaceholder}
                    autoComplete="username"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    {t.passwordLabel}
                  </label>
                  <div className="relative">
                    <input
                      type={showLoginPwd ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder={t.passwordPlaceholder}
                      autoComplete="current-password"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPwd((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      {showLoginPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  <span>{t.rememberMe}</span>
                </label>

                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
                  style={{ backgroundColor: primaryColor }}
                >
                  {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>{t.loginBtn}</span>
                </button>
              </form>

              <p className="mt-6 text-center text-xs text-slate-500">
                {t.noAccount}{' '}
                <Link
                  href="/signup"
                  className="font-bold underline underline-offset-2"
                  style={{ color: primaryColor }}
                >
                  {t.goSignup}
                </Link>
              </p>
            </>
          ) : (
            <>
              <div className="mb-6 text-center">
                <h1 className="text-2xl font-bold text-slate-900">{t.signupTitle}</h1>
                <p className="mt-1 text-xs text-slate-500">{t.signupSubtitle}</p>
              </div>

              {error && (
                <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSignupSubmit} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    {t.emailLabel} *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.emailPlaceholder}
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    {t.passwordLabel} *
                  </label>
                  <div className="relative">
                    <input
                      type={showPwd ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t.passwordPlaceholder}
                      autoComplete="new-password"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <PasswordRulesIndicator password={password} />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    {t.confirmPasswordLabel} *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPwd ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder={t.confirmPasswordPlaceholder}
                      autoComplete="new-password"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPwd((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      {showConfirmPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <PasswordMatchIndicator password={password} passwordConfirm={confirmPassword} />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      {t.nameLabel} *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      autoComplete="name"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      {t.phoneLabel} *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(formatPhoneNumber(e.target.value))}
                      placeholder={t.phonePlaceholder}
                      autoComplete="tel"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      {t.birthLabel}
                    </label>
                    <input
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      {t.genderLabel}
                    </label>
                    <select
                      value={gender}
                      onChange={(e) =>
                        setGender(e.target.value as 'male' | 'female' | '')
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                    >
                      <option value="">{t.genderNone}</option>
                      <option value="male">{t.genderMale}</option>
                      <option value="female">{t.genderFemale}</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={termsConsent}
                      onChange={(e) => setTermsConsent(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300"
                    />
                    <span>{t.termsLabel}</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={privacyConsent}
                      onChange={(e) => setPrivacyConsent(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300"
                    />
                    <span>{t.privacyLabel}</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-slate-500">
                    <input
                      type="checkbox"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300"
                    />
                    <span>{t.marketingLabel}</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
                  style={{ backgroundColor: primaryColor }}
                >
                  {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>{t.signupBtn}</span>
                </button>
              </form>

              <p className="mt-6 text-center text-xs text-slate-500">
                {t.hasAccount}{' '}
                <Link
                  href="/login"
                  className="font-bold underline underline-offset-2"
                  style={{ color: primaryColor }}
                >
                  {t.goLogin}
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
