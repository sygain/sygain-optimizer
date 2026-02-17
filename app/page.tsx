'use client';

import React, { useState } from 'react';
import { Cloud, ArrowRight, ArrowLeft, CheckCircle, Lock, AlertCircle, Zap, Download, Calendar, Mail, TrendingUp, Award, BarChart3, Shield, Users, Target, Building2 } from 'lucide-react';

export default function SygainApp() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [teaserAnswers, setTeaserAnswers] = useState({});
  const [userEmail, setUserEmail] = useState('');
  const [userCompany, setUserCompany] = useState('');
  const [currentTeaserQ, setCurrentTeaserQ] = useState(0);
  const [showLoading, setShowLoading] = useState(false);

  const goToPage = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const startAnalysis = () => {
    setTeaserAnswers({});
    setCurrentTeaserQ(0);
    goToPage('teaser');
  };

  const completeTeaserQuestions = () => {
    setShowLoading(true);
    setTimeout(() => {
      setShowLoading(false);
      goToPage('teaserResults');
    }, 4000);
  };

  const unlockFullAnalysis = () => {
    goToPage('emailGate');
  };

  const submitEmail = () => {
    if (userEmail && userCompany) {
      goToPage('deepDive');
    }
  };

  const completeDeepDive = () => {
    goToPage('finalResults');
  };

  const teaserQuestions = [
    {
      id: 'companySize',
      type: 'single',
      title: 'Hur många anställda har ert företag?',
      options: [
        { value: '1-50', label: '1-50' },
        { value: '51-200', label: '51-200' },
        { value: '201-500', label: '201-500' },
        { value: '501-1000', label: '501-1000' },
        { value: '1000+', label: '1000+' }
      ]
    },
    {
      id: 'cloudPlatforms',
      type: 'multi',
      title: 'Vilka molnplattformar använder ni idag?',
      subtitle: '(Välj alla som stämmer)',
      options: [
        { value: 'aws', label: 'AWS' },
        { value: 'azure', label: 'Microsoft Azure' },
        { value: 'gcp', label: 'Google Cloud Platform' },
        { value: 'none', label: 'Ingen/On-premise' },
        { value: 'unknown', label: 'Vet ej' }
      ]
    },
    {
      id: 'licenses',
      type: 'multi',
      title: 'Vilka licenslösningar använder ni?',
      subtitle: '(Välj alla som stämmer)',
      options: [
        { value: 'm365', label: 'Microsoft 365' },
        { value: 'google', label: 'Google Workspace' },
        { value: 'adobe', label: 'Adobe Creative Cloud' },
        { value: 'other', label: 'Andra SaaS-licenser' },
        { value: 'unknown', label: 'Vet ej' }
      ]
    },
    {
      id: 'annualSpend',
      type: 'single',
      title: 'Ungefär hur stor är er årliga kostnad för moln och licenser?',
      options: [
        { value: 'under-500k', label: 'Under 500 000 kr' },
        { value: '500k-2m', label: '500 000 - 2 miljoner kr' },
        { value: '2m-5m', label: '2 - 5 miljoner kr' },
        { value: '5m-10m', label: '5 - 10 miljoner kr' },
        { value: 'over-10m', label: 'Över 10 miljoner kr' },
        { value: 'unknown', label: 'Vet ej' }
      ]
    },
    {
      id: 'primaryChallenge',
      type: 'single',
      title: 'Vilken av dessa utmaningar känner ni igen mest?',
      options: [
        { value: 'high-costs', label: 'För höga molnkostnader' },
        { value: 'unused-licenses', label: 'Oanvända licenser' },
        { value: 'no-overview', label: 'Svårt att få överblick' },
        { value: 'inefficient', label: 'Ineffektiv arkitektur' },
        { value: 'compliance', label: 'Säkerhet och compliance' },
        { value: 'dont-know', label: 'Vet ej var vi ska börja' }
      ]
    }
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onStart={startAnalysis} />;
      case 'teaser':
        return (
          <TeaserQuestionsPage
            questions={teaserQuestions}
            currentQ={currentTeaserQ}
            setCurrentQ={setCurrentTeaserQ}
            answers={teaserAnswers}
            setAnswers={setTeaserAnswers}
            onComplete={completeTeaserQuestions}
          />
        );
      case 'teaserResults':
        return showLoading ? <LoadingScreen /> : <TeaserResultsPage onUnlock={unlockFullAnalysis} />;
      case 'emailGate':
        return (
          <EmailGatePage
            email={userEmail}
            setEmail={setUserEmail}
            company={userCompany}
            setCompany={setUserCompany}
            onSubmit={submitEmail}
          />
        );
      case 'deepDive':
        return <DeepDivePlaceholder onComplete={completeDeepDive} />;
      case 'finalResults':
        return <FinalResultsPage company={userCompany} />;
      default:
        return <LandingPage onStart={startAnalysis} />;
    }
  };

  return <div>{renderPage()}</div>;
}

function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Cloud className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-slate-900">Sygain</span>
            </div>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Zap className="h-4 w-4" />
            <span>Gratis IT-analys på 5 minuter</span>
          </div>
          
          <h1 className="text-5xl font-bold text-slate-900 leading-tight mb-6">
            Betalar ni för mycket för <span className="text-blue-600">moln och licenser?</span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-8">
            Få en kostnadsfri analys av era optimeringsmöjligheter. Nordiska företag sparar i genomsnitt <strong className="text-slate-900">320 000 kr/år</strong> genom att optimera sin IT-miljö.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button 
              onClick={onStart}
              className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 transition shadow-lg hover:shadow-xl"
            >
              <span>Starta din analys</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition" />
            </button>
          </div>

          <div className="flex items-center justify-center space-x-6 text-sm text-slate-600">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span>Inga kreditkort</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span>100% kostnadsfritt</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span>Tar 5 minuter</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-600 text-lg">
            <strong className="text-slate-900">500+ nöjda kunder</strong> i Norden har redan optimerat sin IT-miljö
          </p>
        </div>
      </section>
    </div>
  );
}

function TeaserQuestionsPage({ questions, currentQ, setCurrentQ, answers, setAnswers, onComplete }: any) {
  const currentQuestion = questions[currentQ];
  const progress = ((currentQ + 1) / questions.length) * 100;
  const isLastQuestion = currentQ === questions.length - 1;

  const handleAnswer = (questionId: string, value: string, isMulti: boolean) => {
    if (isMulti) {
      const current = answers[questionId] || [];
      const newValue = current.includes(value)
        ? current.filter((v: string) => v !== value)
        : [...current, value];
      setAnswers({ ...answers, [questionId]: newValue });
    } else {
      setAnswers({ ...answers, [questionId]: value });
    }
  };

  const canGoNext = () => {
    const answer = answers[currentQuestion.id];
    if (currentQuestion.type === 'single') {
      return answer !== undefined && answer !== '';
    } else {
      return (answer || []).length > 0;
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      onComplete();
    } else {
      setCurrentQ(currentQ + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Cloud className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold text-slate-900">Sygain</span>
            </div>
            <div className="text-sm text-slate-600">
              Fråga {currentQ + 1} av {questions.length}
            </div>
          </div>
        </div>
      </header>

      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 md:p-12">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 font-bold text-lg mb-6">
            {currentQ + 1}
          </div>

          <h2 className="text-3xl font-bold text-slate-900 mb-2">{currentQuestion.title}</h2>
          {currentQuestion.subtitle && <p className="text-slate-600 mb-8">{currentQuestion.subtitle}</p>}

          <div className="space-y-3 mb-8">
            {currentQuestion.options.map((option: any) => {
              const isSelected = currentQuestion.type === 'single'
                ? answers[currentQuestion.id] === option.value
                : (answers[currentQuestion.id] || []).includes(option.value);

              return (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(currentQuestion.id, option.value, currentQuestion.type === 'multi')}
                  className={`w-full text-left p-5 rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50 shadow-md'
                      : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-lg ${isSelected ? 'font-semibold text-blue-900' : 'text-slate-700'}`}>
                      {option.label}
                    </span>
                    {currentQuestion.type === 'single' ? (
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-blue-600 bg-blue-600' : 'border-slate-300'
                      }`}>
                        {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                    ) : (
                      <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                        isSelected ? 'border-blue-600 bg-blue-600' : 'border-slate-300'
                      }`}>
                        {isSelected && <CheckCircle className="w-5 h-5 text-white" />}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-slate-200">
            <button
              onClick={() => currentQ > 0 && setCurrentQ(currentQ - 1)}
              disabled={currentQ === 0}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition ${
                currentQ === 0 ? 'text-slate-400 cursor-not-allowed' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Tillbaka</span>
            </button>

            <button
              onClick={handleNext}
              disabled={!canGoNext()}
              className={`flex items-center space-x-2 px-8 py-3 rounded-lg font-semibold transition ${
                canGoNext()
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>{isLastQuestion ? 'Se min analys' : 'Nästa'}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="relative mb-8">
          <div className="w-24 h-24 mx-auto">
            <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <BarChart3 className="h-10 w-10 text-blue-600" />
            </div>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Analyserar er IT-miljö...</h2>
        <div className="space-y-3 text-left">
          <div className="flex items-center space-x-3 text-slate-700">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span>Jämför med 500+ nordiska företag</span>
          </div>
          <div className="flex items-center space-x-3 text-slate-700">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span>Identifierar optimeringsmöjligheter</span>
          </div>
          <div className="flex items-center space-x-3 text-slate-700 animate-pulse">
            <div className="h-5 w-5 rounded-full border-2 border-blue-600 border-t-transparent animate-spin"></div>
            <span>Beräknar potentiella besparingar</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TeaserResultsPage({ onUnlock }: { onUnlock: () => void }) {
  const insights = [
    {
      priority: 'high',
      icon: AlertCircle,
      title: 'Molnkostnadsoptimering',
      description: 'Er molninfrastruktur visar tecken på över-dimensionering. Företag i er storlek sparar typiskt 35-45% genom arkitektur-optimering.',
      savings: { min: 180000, max: 250000 }
    },
    {
      priority: 'medium',
      icon: Zap,
      title: 'Licensoptimering',
      description: 'Med er storlek har ni troligen oanvända M365-licenser. En licensaudit brukar identifiera 20-30% i besparingar.',
      savings: { min: 90000, max: 140000 }
    },
    {
      priority: 'low',
      icon: BarChart3,
      title: 'Multi-Cloud Strategi',
      description: 'Ni använder flera molnplattformar. Det finns möjlighet att optimera workload-placering.',
      savings: { min: 50000, max: 90000 }
    }
  ];

  const priorityColors: any = {
    high: { bg: 'bg-red-50', border: 'border-red-200', badge: 'bg-red-100', text: 'text-red-700' },
    medium: { bg: 'bg-yellow-50', border: 'border-yellow-200', badge: 'bg-yellow-100', text: 'text-yellow-700' },
    low: { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-100', text: 'text-green-700' }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2">
            <Cloud className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-bold text-slate-900">Sygain</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Analys klar!</h1>
          <p className="text-lg text-slate-600">Baserat på era svar upptäckte vi:</p>
        </div>

        <div className="space-y-4 mb-8">
          {insights.map((insight, idx) => {
            const colors = priorityColors[insight.priority];
            const Icon = insight.icon;
            return (
              <div key={idx} className={`${colors.bg} border-2 ${colors.border} rounded-xl p-6`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`${colors.badge} p-2 rounded-lg`}>
                      <Icon className={`h-6 w-6 ${colors.text}`} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{insight.title}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-slate-900">
                      {insight.savings.min.toLocaleString('sv-SE')} - {insight.savings.max.toLocaleString('sv-SE')} kr/år
                    </p>
                  </div>
                </div>
                <p className="text-slate-700">{insight.description}</p>
              </div>
            );
          })}
        </div>

        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/80 to-white z-10 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center px-4">
              <Lock className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Vill du se detaljerad analys?</h3>
              <p className="text-slate-600 mb-6">Få konkreta besparingsberäkningar och rekommendationer</p>
              <button
                onClick={onUnlock}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg inline-flex items-center space-x-2 shadow-lg transition"
              >
                <span>Få fullständig analys</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <p className="text-sm text-slate-500 mt-4">Kräver e-post • 100% kostnadsfritt</p>
            </div>
          </div>
          <div className="opacity-40 blur-sm pointer-events-none">
            <div className="bg-white rounded-xl border-2 border-slate-200 p-8">
              <div className="space-y-4">
                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                <div className="h-4 bg-slate-200 rounded w-full"></div>
                <div className="h-32 bg-slate-100 rounded-lg mt-6"></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function EmailGatePage({ email, setEmail, company, setCompany, onSubmit }: any) {
  const [role, setRole] = useState('');
  const [gdpr, setGdpr] = useState(false);
  const canSubmit = email && company && gdpr;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2">
            <Cloud className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-bold text-slate-900">Sygain</span>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 md:p-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
              <Lock className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">
            Lås upp din fullständiga analys
          </h2>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border border-blue-200">
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600 mb-2">Estimerad årlig besparing</p>
              <p className="text-4xl font-bold text-blue-600 mb-4">320 000 - 480 000 kr</p>
              <div className="space-y-2 text-sm text-slate-700">
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>3 konkreta optimeringsområden</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">E-postadress *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="din.epost@foretag.se"
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Företag *</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Företagsnamn AB"
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Roll</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:outline-none"
              >
                <option value="">Välj din roll...</option>
                <option value="it-chef">IT-chef</option>
                <option value="cto">CTO</option>
                <option value="cfo">CFO</option>
                <option value="inkop">Inköp</option>
                <option value="vd">VD</option>
                <option value="annat">Annat</option>
              </select>
            </div>

            <div className="pt-4">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={gdpr}
                  onChange={(e) => setGdpr(e.target.checked)}
                  className="mt-1 h-5 w-5 text-blue-600 border-slate-300 rounded"
                />
                <span className="text-sm text-slate-600">
                  Jag godkänner att Sygain kontaktar mig med information relaterad till min analys.
                </span>
              </label>
            </div>

            <button
              onClick={onSubmit}
              disabled={!canSubmit}
              className={`w-full flex items-center justify-center space-x-2 py-4 rounded-lg font-bold text-lg transition ${
                canSubmit
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Fortsätt till fullständig analys</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-200 text-center">
            <p className="text-xs text-slate-500">100% kostnadsfritt • Inga kreditkort krävs</p>
          </div>
        </div>
      </main>
    </div>
  );
}

function DeepDivePlaceholder({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <Cloud className="h-16 w-16 text-blue-600 mx-auto mb-6" />
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Deep Dive-frågor</h2>
        <p className="text-slate-600 mb-6">
          Här skulle de 15-20 djupare frågorna visas. För demo hoppar vi direkt till Final Results.
        </p>
        <button
          onClick={onComplete}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center space-x-2"
        >
          <span>Gå till Final Results</span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

function FinalResultsPage({ company }: { company: string }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Cloud className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold text-slate-900">Sygain</span>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg">
                <Download className="h-4 w-4" />
                <span className="text-sm font-medium">Ladda ner PDF</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Din IT-Optimeringsanalys</h1>
          <p className="text-lg text-slate-600 mb-6">
            Genererad för <strong>{company || 'Ditt företag'}</strong>
          </p>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl p-8 max-w-3xl mx-auto shadow-2xl">
            <p className="text-sm font-medium uppercase tracking-wide mb-2 opacity-90">
              Estimerad Årlig Besparing
            </p>
            <p className="text-5xl font-bold mb-4">320 000 - 480 000 kr</p>
            <p className="text-blue-100">Baserat på er profil och 500+ nordiska företag</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl border-2 border-slate-200 p-6 text-center">
            <p className="text-3xl font-bold text-slate-900 mb-1">3</p>
            <p className="text-sm text-slate-600">Högprioriterade områden</p>
          </div>
          <div className="bg-white rounded-xl border-2 border-slate-200 p-6 text-center">
            <p className="text-3xl font-bold text-slate-900 mb-1">4</p>
            <p className="text-sm text-slate-600">Quick wins identifierade</p>
          </div>
          <div className="bg-white rounded-xl border-2 border-slate-200 p-6 text-center">
            <p className="text-3xl font-bold text-slate-900 mb-1">9</p>
            <p className="text-sm text-slate-600">Konkreta rekommendationer</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">"Så här långt kan en automatisk analys ta er"</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            För att faktiskt genomföra dessa besparingar behöver ni rätt kompetens och verktyg
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => alert('Öppnar bokningssystem (Calendly)...')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg inline-flex items-center justify-center space-x-2 shadow-lg transition"
            >
              <Calendar className="h-5 w-5" />
              <span>Boka 30-min samtal</span>
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-bold text-lg inline-flex items-center justify-center space-x-2 transition border-2 border-white/20">
              <Mail className="h-5 w-5" />
              <span>Skicka rapport</span>
            </button>
          </div>

          <p className="text-sm text-slate-400 mt-6">
            Nästa lediga tid: <strong className="text-white">Imorgon kl 10:00</strong>
          </p>
        </div>
      </main>
    </div>
  );
}