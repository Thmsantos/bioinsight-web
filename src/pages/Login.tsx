import { authService } from '@/services/authService';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { LanguageToggle } from '@/components/ui/LanguageToogle';

function Login() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [acceptedTerms, setAcceptedTerms] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email || !password) {
      alert(t.fillAllFields);
      return;
    }

    if (!acceptedTerms) {
      alert(t.consentAlert);
      return;
    }

    setLoading(true);
    const response = await authService.login(email, password);

    if (response) {
      navigate('/dashboard');
    } else {
      alert(t.invalidCredentials);
    }

    setLoading(false);
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <div className="absolute right-4 top-4">
        <LanguageToggle />
      </div>

      <Card data-testid="login-card" className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-black text-slate-900">BIOINSIGHT</h1>
          <p className="mt-1 text-sm text-slate-500">{t.loginSubtitle}</p>
        </div>

        <form className="space-y-4" onSubmit={handleLogin}>
          <Input
            id="email"
            type="email"
            label={t.emailAddress}
            placeholder={t.emailAddress}
            data-testid="login-email-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            id="password"
            type="password"
            label={t.password}
            placeholder={t.password}
            data-testid="login-password-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-slate-600 cursor-pointer">
            <input
              id="terms-consent"
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              data-testid="login-consent-checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
            <span>{t.consentText}</span>
          </label>

          <Button
            type="submit"
            data-testid="login-submit-btn"
            className="w-full"
            disabled={!acceptedTerms || loading}
            isLoading={loading}
          >
            {t.signIn}
          </Button>
          <div className="pt-2 text-center text-sm text-slate-600">
            {t.noAccount}{' '}
            <Link
              to="/register"
              data-testid="register-link"
              className="font-medium text-brand-600 hover:text-brand-700 hover:underline"
            >
              {t.signUp}
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
}

export { Login };