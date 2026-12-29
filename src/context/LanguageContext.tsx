/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { storage } from '@/utils/storage';

export type Language = 'en' | 'pt-BR';

const translations = {
  en: {
    cancel: 'Cancel',
    logout: 'Logout',
    dashboard: 'Dashboard',
    profile: 'Profile',
    latest: 'Latest',
    loginSubtitle: 'Sign In to your account',
    emailAddress: 'Email Address',
    password: 'Password',
    signIn: 'Sign In',
    noAccount: "Don't have an account?",
    signUp: 'Sign up',
    fillAllFields: 'Fill all fields!',
    invalidCredentials: 'Invalid credentials!',
    consentAlert: 'Please accept the data processing and sharing terms to continue.',
    consentText: 'I acknowledge and agree to the processing and sharing of my personal data and the information contained in my bioimpedance exam reports for analysis and storage within the platform.',
    registerSubtitle: 'Create your account',
    create: 'Create',
    hasAccount: 'Already have an account?',
    errorCreatingUser: 'Error creating user!',
    dashboardTitle: 'Your Body Composition Dashboard',
    comparingAll: 'Comparing all your bioimpedance reports side by side.',
    viewingDetails: (filename: string, date: string) => `Viewing detailed metrics for ${filename} (${date}).`,
    compareAllBtn: 'Compare All Reports',
    allReportsOption: (count: number) => `All Reports (Compare All — ${count})`,
    emptyReports: 'No bioimpedance reports found yet. Upload your first InBody PDF below.',
    uploadNewPdf: '+ Upload New InBody PDF',
    metrics: {
      weight: { label: 'Weight', desc: 'Total body weight across exams' },
      fatPercentage: { label: 'Body Fat Percentage', desc: 'Proportion of body fat to total weight' },
      fatMass: { label: 'Body Fat Mass', desc: 'Total weight of fat in the body' },
      visceralFat: { label: 'Visceral Fat Level', desc: 'Fat stored around internal organs' },
      protein: { label: 'Protein', desc: 'Essential muscle building block' },
      water: { label: 'Total Body Water', desc: 'Hydration and fluid balance' },
      bmi: { label: 'BMI (Body Mass Index)', desc: 'Weight-to-height ratio indicator' },
      basalRate: { label: 'Basal Metabolic Rate (BMR)', desc: 'Daily calories burned at rest' },
      waistAndHips: { label: 'Waist-Hip Ratio', desc: 'Body fat distribution indicator' },
    },
    // Upload Modal
    uploadTitle: 'Upload InBody PDF Report',
    uploadSubtitle: 'Select the bioimpedance file for processing',
    uploadDropText: 'Click to select or drag the PDF here',
    uploadLimitText: 'PDF files only (max. 10MB)',
    processReport: 'Process Report',
    invalidPdfError: 'Please select PDF files only.',
    conflictError: 'A report with this name already exists.',
    uploadFailedError: 'Failed to upload the PDF file. Please try again.',
    myProfile: 'My Profile',
    userInfo: 'User Information',
    name: 'Name',
    email: 'Email',
    changePassword: 'Change Password',
    saveChanges: 'Save Changes',
    myReports: 'My Reports',
    myReportsSubtitle: 'Your uploaded InBody bioimpedance reports',
    reportName: 'Report Name',
    dateUploaded: 'Date Uploaded',
    actions: 'Actions',
    download: 'Download',
    delete: 'Delete',
  },
  'pt-BR': {
    cancel: 'Cancelar',
    logout: 'Sair',
    dashboard: 'Painel',
    profile: 'Perfil',
    latest: 'Último',
    loginSubtitle: 'Entre na sua conta',
    emailAddress: 'Endereço de e-mail',
    password: 'Senha',
    signIn: 'Entrar',
    noAccount: 'Não tem uma conta?',
    signUp: 'Cadastre-se',
    fillAllFields: 'Preencha todos os campos!',
    invalidCredentials: 'Credenciais inválidas!',
    consentAlert: 'Você precisa aceitar os termos de ciência e compartilhamento de dados para continuar.',
    consentText: 'Declaro estar ciente e autorizo o tratamento e o compartilhamento dos meus dados pessoais e das informações contidas nos meus exames de bioimpedância para fins de processamento e análise na plataforma.',
    registerSubtitle: 'Crie sua conta',
    create: 'Criar',
    hasAccount: 'Já tem uma conta?',
    errorCreatingUser: 'Erro ao criar usuário!',
    dashboardTitle: 'Painel de Composição Corporal',
    comparingAll: 'Comparando todos os seus relatórios de bioimpedância lado a lado.',
    viewingDetails: (filename: string, date: string) => `Exibindo métricas detalhadas de ${filename} (${date}).`,
    compareAllBtn: 'Comparar Todos',
    allReportsOption: (count: number) => `Todos os Relatórios (Comparar — ${count})`,
    emptyReports: 'Nenhum relatório de bioimpedância encontrado ainda. Envie seu primeiro PDF InBody abaixo.',
    uploadNewPdf: '+ Enviar Novo PDF InBody',
    metrics: {
      weight: { label: 'Peso', desc: 'Peso corporal total entre os exames' },
      fatPercentage: { label: 'Percentual de Gordura', desc: 'Proporção de gordura em relação ao peso total' },
      fatMass: { label: 'Massa de Gordura', desc: 'Peso total de gordura no corpo' },
      visceralFat: { label: 'Nível de Gordura Visceral', desc: 'Gordura armazenada ao redor dos órgãos' },
      protein: { label: 'Proteína', desc: 'Componente essencial para construção muscular' },
      water: { label: 'Água Corporal Total', desc: 'Hidratação e equilíbrio hídrico' },
      bmi: { label: 'IMC (Índice de Massa Corporal)', desc: 'Indicador da relação peso-altura' },
      basalRate: { label: 'Taxa Metabólica Basal (TMB)', desc: 'Calorias gastas diariamente em repouso' },
      waistAndHips: { label: 'Relação Cintura-Quadril', desc: 'Indicador de distribuição de gordura corporal' },
    },
    uploadTitle: 'Enviar Relatório PDF InBody',
    uploadSubtitle: 'Selecione o arquivo de bioimpedância para processamento',
    uploadDropText: 'Clique para selecionar ou arraste o PDF aqui',
    uploadLimitText: 'Apenas arquivos PDF (máx. 10MB)',
    processReport: 'Processar Relatório',
    invalidPdfError: 'Por favor, selecione apenas arquivos no formato PDF.',
    conflictError: 'Já existe um relatório cadastrado com este nome.',
    uploadFailedError: 'Falha ao enviar o arquivo PDF. Tente novamente.',
    myProfile: 'Meu Perfil',
    userInfo: 'Informações do Usuário',
    name: 'Nome',
    email: 'E-mail',
    changePassword: 'Alterar Senha',
    saveChanges: 'Salvar Alterações',
    myReports: 'Meus Relatórios',
    myReportsSubtitle: 'Seus relatórios de bioimpedância InBody enviados',
    reportName: 'Nome do Relatório',
    dateUploaded: 'Data do Envio',
    actions: 'Ações',
    download: 'Baixar',
    delete: 'Excluir',
  },
} as const;

type Translations = (typeof translations)[Language];

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    return storage.get<Language>('lang') || 'pt-BR';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    storage.set<Language>('lang', lang);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'pt-BR' : 'en');
  };

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, toggleLanguage, t: translations[language] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}