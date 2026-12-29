import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import React from 'react';
import { registerService } from '@/services/registerService';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { LanguageToggle } from '@/components/ui/LanguageToogle';

function Register() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || !password) {
      alert(t.fillAllFields);
      return;
    }
    setLoading(true);

    const response = await registerService.register(email, password);

    if (response) {
      navigate('/login');
    } else {
      alert(t.errorCreatingUser);
    }

    setLoading(false);
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <div className="absolute right-4 top-4">
        <LanguageToggle />
      </div>

      <Card data-testid="register-card" className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-black text-slate-900">BIOINSIGHT</h1>
          <p className="mt-1 text-sm text-slate-500">{t.registerSubtitle}</p>
        </div>

        <form className="space-y-4" onSubmit={handleRegister}>
          <Input
            id="email"
            type="email"
            label={t.emailAddress}
            placeholder={t.emailAddress}
            data-testid="register-email-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            id="password"
            type="password"
            label={t.password}
            placeholder={t.password}
            data-testid="register-password-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            type="submit"
            data-testid="register-submit-btn"
            className="w-full"
            isLoading={loading}
          >
            {t.create}
          </Button>
          <div className="pt-2 text-center text-sm text-slate-600">
            {t.hasAccount}{' '}
            <Link
              to="/login"
              data-testid="login-link"
              className="font-medium text-brand-600 hover:text-brand-700 hover:underline"
            >
              {t.signIn}
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
}

export { Register };