import { useLanguage } from '@/context/LanguageContext';
import { Globe } from 'lucide-react';

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      data-testid="language-toggle-btn"
      title={language === 'en' ? 'Switch to Portuguese' : 'Mudar para Inglês'}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
    >
      <Globe className="h-3.5 w-3.5 text-slate-500" />
      <span>{language === 'en' ? 'EN' : 'PT-BR'}</span>
    </button>
  );
}