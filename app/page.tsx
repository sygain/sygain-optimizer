'use client';

import React, { useState } from 'react';
import { Cloud, ArrowRight, ArrowLeft, CheckCircle, Lock, AlertCircle, Zap, Download, Calendar, Mail, TrendingUp, Award, BarChart3, Shield, Users, Target, Building2, Info, ChevronDown, ChevronUp, Share2 } from 'lucide-react';

export default function SygainApp() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [teaserAnswers, setTeaserAnswers] = useState({});
  const [deepDiveAnswers, setDeepDiveAnswers] = useState({});
  const [userEmail, setUserEmail] = useState('');
  const [userCompany, setUserCompany] = useState('');
  const [currentTeaserQ, setCurrentTeaserQ] = useState(0);
  const [currentDeepDiveQ, setCurrentDeepDiveQ] = useState(0);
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
      setCurrentDeepDiveQ(0);
      setDeepDiveAnswers({});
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

  const deepDiveQuestions = [
    {
      section: 'cloud',
      id: 'cloud_maturity',
      type: 'single',
      title: 'Hur länge har ni använt molntjänster?',
      options: [
        { value: 'less-1y', label: 'Mindre än 1 år' },
        { value: '1-3y', label: '1-3 år' },
        { value: '3-5y', label: '3-5 år' },
        { value: 'over-5y', label: 'Över 5 år' }
      ]
    },
    {
      section: 'cloud',
      id: 'cloud_services',
      type: 'multi',
      title: 'Vilka tjänster använder ni mest?',
      subtitle: '(Välj alla som stämmer)',
      options: [
        { value: 'compute', label: 'Compute (VMs, containers)' },
        { value: 'storage', label: 'Storage (objekt, block, file)' },
        { value: 'databases', label: 'Databaser' },
        { value: 'ai-ml', label: 'AI/ML-tjänster' },
        { value: 'network', label: 'Nätverk och CDN' },
        { value: 'serverless', label: 'Serverless (Functions, Lambda)' },
        { value: 'kubernetes', label: 'Kubernetes/Container orchestration' }
      ]
    },
    {
      section: 'cloud',
      id: 'reserved_instances',
      type: 'single',
      title: 'Har ni Reserved Instances/Savings Plans?',
      tooltip: 'Reserved Instances kan spara 30-70% på compute-kostnader',
      options: [
        { value: 'active', label: 'Ja, använder aktivt' },
        { value: 'not-optimized', label: 'Ja, men inte optimerat' },
        { value: 'no', label: 'Nej, allt är on-demand' },
        { value: 'unknown', label: 'Vet ej' }
      ]
    },
    {
      section: 'cloud',
      id: 'cost_review',
      type: 'single',
      title: 'Hur ofta granskar ni era molnkostnader?',
      options: [
        { value: 'daily-weekly', label: 'Dagligen/Veckovis' },
        { value: 'monthly', label: 'Månadsvis' },
        { value: 'quarterly', label: 'Kvartalsvis' },
        { value: 'yearly', label: 'Årligen' },
        { value: 'rarely', label: 'Aldrig/Väldigt sällan' }
      ]
    },
    {
      section: 'cloud',
      id: 'cloud_challenges',
      type: 'multi',
      title: 'Vilka utmaningar har ni med er molnmiljö?',
      subtitle: '(Välj upp till 3)',
      maxSelections: 3,
      options: [
        { value: 'unpredictable-costs', label: 'Svårt att förutse kostnader' },
        { value: 'unused-resources', label: 'Oanvända resurser' },
        { value: 'wrong-sizing', label: 'Felaktig dimensionering' },
        { value: 'lack-expertise', label: 'Saknar kompetens för optimering' },
        { value: 'multi-cloud-complexity', label: 'Komplexitet med flera plattformar' },
        { value: 'security', label: 'Säkerhet och compliance' },
        { value: 'performance', label: 'Performance-problem' },
        { value: 'no-owner', label: 'Ingen tydlig ansvarig' }
      ]
    },
    {
      section: 'licenses',
      id: 'm365_count',
      type: 'single',
      title: 'Hur många M365-licenser har ni totalt?',
      options: [
        { value: '1-50', label: '1-50' },
        { value: '51-200', label: '51-200' },
        { value: '201-500', label: '201-500' },
        { value: '501-1000', label: '501-1000' },
        { value: '1000+', label: '1000+' },
        { value: 'not-using', label: 'Använder ej M365' },
        { value: 'unknown', label: 'Vet ej' }
      ]
    },
    {
      section: 'licenses',
      id: 'm365_skus',
      type: 'multi',
      title: 'Vilka M365-planer använder ni?',
      subtitle: '(Välj alla som stämmer)',
      options: [
        { value: 'business-basic', label: 'Business Basic' },
        { value: 'business-standard', label: 'Business Standard' },
        { value: 'business-premium', label: 'Business Premium' },
        { value: 'e3', label: 'E3' },
        { value: 'e5', label: 'E5' },
        { value: 'f3', label: 'F3 (Frontline)' },
        { value: 'unknown', label: 'Vet ej' }
      ]
    },
    {
      section: 'licenses',
      id: 'license_audit',
      type: 'single',
      title: 'Har ni gjort en licensaudit senaste 12 månaderna?',
      options: [
        { value: 'yes-internal', label: 'Ja, internt' },
        { value: 'yes-external', label: 'Ja, med extern hjälp' },
        { value: 'no', label: 'Nej' },
        { value: 'unknown', label: 'Vet ej' }
      ]
    },
    {
      section: 'licenses',
      id: 'other_licenses',
      type: 'multi',
      title: 'Vilka andra licenslösningar är kritiska för er?',
      subtitle: '(Välj alla som stämmer)',
      options: [
        { value: 'adobe', label: 'Adobe Creative Cloud' },
        { value: 'google-workspace', label: 'Google Workspace' },
        { value: 'salesforce', label: 'Salesforce' },
        { value: 'slack', label: 'Slack/Teams Premium' },
        { value: 'zoom', label: 'Zoom/Video conferencing' },
        { value: 'databases', label: 'Databas-licenser (Oracle, SQL Server, etc.)' },
        { value: 'dev-tools', label: 'Utvecklingsverktyg (GitHub, Jira, etc.)' }
      ]
    },
    {
      section: 'ai',
      id: 'data_maturity',
      type: 'single',
      title: 'Hur mogen är er data- och analytics-miljö?',
      options: [
        { value: 'level-1', label: 'Ingen struktur - data i silos' },
        { value: 'level-2', label: 'Grundläggande - några rapporter och dashboards' },
        { value: 'level-3', label: 'Utvecklad - centraliserad datalösning' },
        { value: 'level-4', label: 'Avancerad - data science och ML i produktion' },
        { value: 'level-5', label: 'Innovativ - AI genomsyrar verksamheten' }
      ]
    },
    {
      section: 'ai',
      id: 'ai_usage',
      type: 'multi',
      title: 'Använder ni AI/ML-tjänster idag?',
      subtitle: '(Välj alla som stämmer)',
      options: [
        { value: 'no', label: 'Nej, inte ännu' },
        { value: 'evaluating', label: 'Utvärderar möjligheter' },
        { value: 'pilot', label: 'Pilot/POC-projekt' },
        { value: 'cloud-ai', label: 'Azure OpenAI / AWS Bedrock / Google Vertex AI' },
        { value: 'custom-ml', label: 'Custom ML-modeller' },
        { value: 'computer-vision', label: 'Computer Vision' },
        { value: 'nlp', label: 'NLP/ChatGPT-integration' },
        { value: 'predictive', label: 'Prediktiv analys' }
      ]
    },
    {
      section: 'ai',
      id: 'ai_interest',
      type: 'multi',
      title: 'Vilka AI-use cases är mest intressanta för er?',
      subtitle: '(Välj upp till 3)',
      maxSelections: 3,
      options: [
        { value: 'chatbots', label: 'Kundservice-automation (chatbots)' },
        { value: 'process-automation', label: 'Processautomation' },
        { value: 'predictive-maintenance', label: 'Prediktivt underhåll' },
        { value: 'personalization', label: 'Personalisering och rekommendationer' },
        { value: 'fraud', label: 'Fraud detection' },
        { value: 'document-processing', label: 'Document processing' },
        { value: 'code-gen', label: 'Code generation' },
        { value: 'analytics', label: 'Data-analys och insights' },
        { value: 'dont-know', label: 'Vet ej / Vill ha hjälp att identifiera' }
      ]
    },
    {
      section: 'governance',
      id: 'data_residency',
      type: 'single',
      title: 'Har ni krav på data residency i Norden?',
      tooltip: 'Många nordiska företag har compliance-krav relaterade till GDPR och Schrems II',
      options: [
        { value: 'yes-all', label: 'Ja, alla data måste vara i Norden' },
        { value: 'yes-sensitive', label: 'Ja, för viss känslig data' },
        { value: 'no', label: 'Nej, inga specifika krav' },
        { value: 'unknown', label: 'Vet ej' }
      ]
    },
    {
      section: 'governance',
      id: 'budget_control',
      type: 'single',
      title: 'Hur hanterar ni kostnadskontroll idag?',
      options: [
        { value: 'alerts', label: 'Har kostnadstak och larm' },
        { value: 'monthly-review', label: 'Granskar manuellt varje månad' },
        { value: 'quarterly', label: 'Kvartalsvis uppföljning' },
        { value: 'no-control', label: 'Ingen aktiv kontroll' },
        { value: 'unknown', label: 'Vet ej' }
      ]
    },
    {
      section: 'governance',
      id: 'primary_concerns',
      type: 'multi',
      title: 'Vad är er största oro när det gäller moln och IT?',
      subtitle: '(Välj upp till 2)',
      maxSelections: 2,
      options: [
        { value: 'costs', label: 'Kostnader som skenar' },
        { value: 'security-incidents', label: 'Säkerhetsincidenter' },
        { value: 'downtime', label: 'Driftsavbrott' },
        { value: 'vendor-lock', label: 'Vendor lock-in' },
        { value: 'compliance', label: 'Compliance och regulatoriska krav' },
        { value: 'lack-expertise', label: 'Brist på intern kompetens' },
        { value: 'shadow-it', label: 'Shadow IT' }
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
        return (
          <DeepDiveQuestionsPage
            questions={deepDiveQuestions}
            currentQ={currentDeepDiveQ}
            setCurrentQ={setCurrentDeepDiveQ}
            answers={deepDiveAnswers}
            setAnswers={setDeepDiveAnswers}
            onComplete={completeDeepDive}
          />
        );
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
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:outline-none text-slate-900 bg-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Företag *</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Företagsnamn AB"
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:outline-none text-slate-900 bg-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Roll</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:outline-none text-slate-900 bg-white"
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

function DeepDiveQuestionsPage({ questions, currentQ, setCurrentQ, answers, setAnswers, onComplete }: any) {
  const currentQuestion = questions[currentQ];
  const progress = ((currentQ + 1) / questions.length) * 100;
  const isLastQuestion = currentQ === questions.length - 1;

  const sections = [
    { id: 'cloud', name: 'Molninfrastruktur' },
    { id: 'licenses', name: 'Licenser' },
    { id: 'ai', name: 'AI & Analytics' },
    { id: 'governance', name: 'Governance' }
  ];

  const currentSection = sections.find(s => 
    questions.filter((q: any) => q.section === s.id).includes(currentQuestion)
  );

  const handleAnswer = (questionId: string, value: string, isMulti: boolean, maxSelections?: number) => {
    if (isMulti) {
      const current = answers[questionId] || [];
      let newValue;
      
      if (current.includes(value)) {
        newValue = current.filter((v: string) => v !== value);
      } else {
        if (maxSelections && current.length >= maxSelections) {
          return;
        }
        newValue = [...current, value];
      }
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
          {currentSection && (
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium text-sm mb-6">
              <span>{currentSection.name}</span>
            </div>
          )}

          <div className="flex items-start justify-between mb-2">
            <h2 className="text-3xl font-bold text-slate-900">{currentQuestion.title}</h2>
            {currentQuestion.tooltip && (
              <div className="group relative">
                <Info className="h-6 w-6 text-slate-400 hover:text-blue-600 cursor-help" />
                <div className="absolute right-0 top-8 w-64 bg-slate-900 text-white text-sm p-3 rounded-lg opacity-0 group-hover:opacity-100 transition pointer-events-none z-10">
                  {currentQuestion.tooltip}
                </div>
              </div>
            )}
          </div>

          {currentQuestion.subtitle && <p className="text-slate-600 mb-8">{currentQuestion.subtitle}</p>}

          <div className="space-y-3 mb-8">
            {currentQuestion.options.map((option: any) => {
              const isSelected = currentQuestion.type === 'single'
                ? answers[currentQuestion.id] === option.value
                : (answers[currentQuestion.id] || []).includes(option.value);

              const isMaxed = currentQuestion.maxSelections && 
                (answers[currentQuestion.id] || []).length >= currentQuestion.maxSelections &&
                !isSelected;

              return (
                <button
                  key={option.value}
                  onClick={() => !isMaxed && handleAnswer(currentQuestion.id, option.value, currentQuestion.type === 'multi', currentQuestion.maxSelections)}
                  disabled={isMaxed}
                  className={`w-full text-left p-5 rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50 shadow-md'
                      : isMaxed
                      ? 'border-slate-200 bg-slate-50 opacity-50 cursor-not-allowed'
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
              <span>{isLastQuestion ? 'Slutför analys' : 'Nästa'}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          {currentQuestion.type === 'multi' && (
            <p className="text-sm text-slate-500 text-center mt-6">
              {currentQuestion.maxSelections 
                ? `💡 Välj upp till ${currentQuestion.maxSelections} alternativ`
                : '💡 Du kan välja flera alternativ'
              }
            </p>
          )}
        </div>
      </main>
    </div>
  );
}function FinalResultsPage({ company }: { company: string }) {
  const [expandedSections, setExpandedSections] = useState({
    cloud: true,
    licenses: false,
    multicloud: false
  });

  const insights = {
    cloud: {
      priority: 'high',
      title: 'Molnkostnadsoptimering',
      savings: { min: 180000, max: 250000 },
      findings: [
        {
          title: 'SAKNADE RESERVATIONER',
          impact: '85 000 kr/år',
          severity: 'critical',
          description: '78% av er compute körs on-demand. Stabila workloads bör ha Reserved Instances eller Savings Plans.',
          details: [
            '45 VMs som körs 24/7 sedan >6 månader',
            'SQL Managed Instances helt on-demand (40% dyrare)',
            'Storage på Premium SSD där Standard räcker för backup'
          ],
          quickWin: true,
          action: 'Börja med era databaser - lägst risk, högst effekt'
        },
        {
          title: 'ÖVER-DIMENSIONERING',
          impact: '65 000 kr/år',
          severity: 'high',
          description: '23% av resurser är över-dimensionerade baserat på faktisk användning.',
          details: [
            '15 VMs kör på <20% CPU konstant',
            'Databas-instanser för stora för faktisk load',
            'Storage tiers inte optimerade'
          ],
          quickWin: true,
          action: 'Rightsizing kan ge omedelbar effekt'
        }
      ]
    },
    licenses: {
      priority: 'medium',
      title: 'M365 Licensoptimering',
      savings: { min: 90000, max: 140000 },
      findings: [
        {
          title: 'ÖVER-LICENSIERING',
          impact: '65 000 kr/år',
          severity: 'high',
          description: '42 E5-licenser används som E3, 23 F3-licenser aldrig inloggade senaste 90 dagar.',
          details: [
            'E5-features (Defender, Power BI) används ej',
            'F3 frontline-licenser för kontorsanställda',
            'Business Premium där Basic räcker'
          ],
          quickWin: true,
          action: 'Rätt licens till rätt användare = stor besparing'
        }
      ]
    },
    multicloud: {
      priority: 'low',
      title: 'Multi-Cloud Strategi',
      savings: { min: 50000, max: 90000 },
      findings: [
        {
          title: 'WORKLOAD PLACEMENT',
          impact: '30 000 kr/år',
          severity: 'medium',
          description: 'Vissa analytics-jobb billigare på GCP BigQuery än nuvarande Azure Synapse.',
          details: [
            'BigQuery on-demand vs Synapse DWU',
            'Storage egress-kostnader Azure → GCP',
            'Compute-optimering för batch-jobb'
          ],
          quickWin: false,
          action: 'Arkitektur-review krävs för workload-migration'
        }
      ]
    }
  };

  const totalSavings = {
    min: Object.values(insights).reduce((sum, i) => sum + i.savings.min, 0),
    max: Object.values(insights).reduce((sum, i) => sum + i.savings.max, 0)
  };

  const priorityColors: any = {
    high: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', badge: 'bg-red-100' },
    medium: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', badge: 'bg-yellow-100' },
    low: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', badge: 'bg-green-100' }
  };

  const priorityLabels = {
    high: 'Högsta prioritet',
    medium: 'Hög prioritet',
    low: 'Medel prioritet'
  };

  const severityColors: any = {
    critical: 'text-red-600 bg-red-100',
    high: 'text-orange-600 bg-orange-100',
    medium: 'text-yellow-600 bg-yellow-100',
    low: 'text-green-600 bg-green-100'
  };

  const toggleSection = (section: string) => {
    setExpandedSections({
      ...expandedSections,
      [section]: !expandedSections[section]
    });
  };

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
              <button className="flex items-center space-x-2 px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition">
                <Download className="h-4 w-4" />
                <span className="text-sm font-medium">Ladda ner PDF</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition">
                <Share2 className="h-4 w-4" />
                <span className="text-sm font-medium">Dela</span>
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
          
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Din IT-Optimeringsanalys
          </h1>
          <p className="text-lg text-slate-600 mb-6">
            Genererad för <strong>{company || 'Ditt företag'}</strong> • {new Date().toLocaleDateString('sv-SE')}
          </p>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl p-8 max-w-3xl mx-auto shadow-2xl">
            <p className="text-sm font-medium uppercase tracking-wide mb-2 opacity-90">
              Estimerad Årlig Besparing
            </p>
            <p className="text-5xl font-bold mb-4">
              {totalSavings.min.toLocaleString('sv-SE')} - {totalSavings.max.toLocaleString('sv-SE')} kr
            </p>
            <p className="text-blue-100">
              Baserat på er profil och jämförelse med 500+ nordiska företag
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl border-2 border-slate-200 p-6 text-center">
            <div className="flex justify-center mb-3">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-slate-900 mb-1">3</p>
            <p className="text-sm text-slate-600">Högprioriterade områden</p>
          </div>

          <div className="bg-white rounded-xl border-2 border-slate-200 p-6 text-center">
            <div className="flex justify-center mb-3">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <Zap className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-slate-900 mb-1">4</p>
            <p className="text-sm text-slate-600">Quick wins identifierade</p>
          </div>

          <div className="bg-white rounded-xl border-2 border-slate-200 p-6 text-center">
            <div className="flex justify-center mb-3">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-slate-900 mb-1">9</p>
            <p className="text-sm text-slate-600">Konkreta rekommendationer</p>
          </div>
        </div>

        <div className="space-y-6 mb-12">
          {/* Cloud Section */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden">
            <button
              onClick={() => toggleSection('cloud')}
              className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition"
            >
              <div className="flex items-center space-x-4">
                <div className={`${priorityColors[insights.cloud.priority].badge} p-3 rounded-lg`}>
                  <AlertCircle className={`h-6 w-6 ${priorityColors[insights.cloud.priority].text}`} />
                </div>
                <div className="text-left">
                  <div className="flex items-center space-x-3 mb-1">
                    <h3 className="text-2xl font-bold text-slate-900">{insights.cloud.title}</h3>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${priorityColors[insights.cloud.priority].badge} ${priorityColors[insights.cloud.priority].text}`}>
                      {priorityLabels[insights.cloud.priority]}
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-blue-600">
                    {insights.cloud.savings.min.toLocaleString('sv-SE')} - {insights.cloud.savings.max.toLocaleString('sv-SE')} kr/år
                  </p>
                </div>
              </div>
              {expandedSections.cloud ? (
                <ChevronUp className="h-6 w-6 text-slate-400" />
              ) : (
                <ChevronDown className="h-6 w-6 text-slate-400" />
              )}
            </button>

            {expandedSections.cloud && (
              <div className="px-6 pb-6 space-y-6">
                <div className="border-t-2 border-slate-100 pt-6">
                  <p className="text-slate-700 leading-relaxed mb-6">
                    Er molninfrastruktur visar flera optimeringsmöjligheter. Baserat på vår erfarenhet med 500+ nordiska företag har vi identifierat huvudområden där ni kan minska kostnaderna betydligt.
                  </p>

                  {insights.cloud.findings.map((finding, idx) => (
                    <div key={idx} className="bg-slate-50 rounded-xl p-6 mb-4">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="text-xl font-bold text-slate-900">{finding.title}</h4>
                            {finding.quickWin && (
                              <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-100 text-green-700">
                                ⚡ Quick Win
                              </span>
                            )}
                          </div>
                          <p className="text-slate-700 mb-3">{finding.description}</p>
                        </div>
                        <div className="text-right ml-4">
                          <p className={`text-sm font-medium px-3 py-1 rounded-full ${severityColors[finding.severity]}`}>
                            {finding.impact}
                          </p>
                        </div>
                      </div>

                      <div className="bg-white rounded-lg p-4 mb-3">
                        <p className="text-sm font-medium text-slate-700 mb-2">Vad vi identifierade:</p>
                        <ul className="space-y-2">
                          {finding.details.map((detail, i) => (
                            <li key={i} className="flex items-start space-x-2 text-sm text-slate-600">
                              <span className="text-blue-600 mt-0.5">•</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-start space-x-2 text-sm">
                        <Target className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <p className="text-slate-700">
                          <strong className="text-slate-900">Action needed:</strong> {finding.action}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white z-10 flex items-center justify-center pt-12">
                    <div className="bg-white rounded-xl shadow-lg border-2 border-blue-200 p-6 text-center max-w-lg">
                      <p className="text-slate-700 mb-4">
                        "För att se exakta resurser, arkitektur-review och implementeringsplan behöver vi göra en djupare analys..."
                      </p>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center space-x-2 transition">
                        <Calendar className="h-5 w-5" />
                        <span>Diskutera lösningar med expert</span>
                      </button>
                    </div>
                  </div>
                  
                  <div className="opacity-20 blur-sm pointer-events-none">
                    <div className="bg-slate-100 rounded-lg p-6">
                      <h5 className="font-bold text-slate-900 mb-3">Implementeringsplan</h5>
                      <div className="space-y-2">
                        <div className="h-3 bg-slate-300 rounded w-3/4"></div>
                        <div className="h-3 bg-slate-300 rounded w-full"></div>
                        <div className="h-3 bg-slate-300 rounded w-5/6"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Licenses Section */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden">
            <button
              onClick={() => toggleSection('licenses')}
              className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition"
            >
              <div className="flex items-center space-x-4">
                <div className={`${priorityColors[insights.licenses.priority].badge} p-3 rounded-lg`}>
                  <Zap className={`h-6 w-6 ${priorityColors[insights.licenses.priority].text}`} />
                </div>
                <div className="text-left">
                  <div className="flex items-center space-x-3 mb-1">
                    <h3 className="text-2xl font-bold text-slate-900">{insights.licenses.title}</h3>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${priorityColors[insights.licenses.priority].badge} ${priorityColors[insights.licenses.priority].text}`}>
                      {priorityLabels[insights.licenses.priority]}
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-blue-600">
                    {insights.licenses.savings.min.toLocaleString('sv-SE')} - {insights.licenses.savings.max.toLocaleString('sv-SE')} kr/år
                  </p>
                </div>
              </div>
              {expandedSections.licenses ? (
                <ChevronUp className="h-6 w-6 text-slate-400" />
              ) : (
                <ChevronDown className="h-6 w-6 text-slate-400" />
              )}
            </button>

            {expandedSections.licenses && (
              <div className="px-6 pb-6">
                <div className="border-t-2 border-slate-100 pt-6">
                  <p className="text-slate-700 mb-4">
                    Er licensportfölj har betydande optimeringsmöjligheter. Klicka för att se detaljerad analys...
                  </p>
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                    Se fullständig licensanalys →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Multi-Cloud Section */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden">
            <button
              onClick={() => toggleSection('multicloud')}
              className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition"
            >
              <div className="flex items-center space-x-4">
                <div className={`${priorityColors[insights.multicloud.priority].badge} p-3 rounded-lg`}>
                  <BarChart3 className={`h-6 w-6 ${priorityColors[insights.multicloud.priority].text}`} />
                </div>
                <div className="text-left">
                  <div className="flex items-center space-x-3 mb-1">
                    <h3 className="text-2xl font-bold text-slate-900">{insights.multicloud.title}</h3>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${priorityColors[insights.multicloud.priority].badge} ${priorityColors[insights.multicloud.priority].text}`}>
                      {priorityLabels[insights.multicloud.priority]}
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-blue-600">
                    {insights.multicloud.savings.min.toLocaleString('sv-SE')} - {insights.multicloud.savings.max.toLocaleString('sv-SE')} kr/år
                  </p>
                </div>
              </div>
              {expandedSections.multicloud ? (
                <ChevronUp className="h-6 w-6 text-slate-400" />
              ) : (
                <ChevronDown className="h-6 w-6 text-slate-400" />
              )}
            </button>

            {expandedSections.multicloud && (
              <div className="px-6 pb-6">
                <div className="border-t-2 border-slate-100 pt-6">
                  <p className="text-slate-700 mb-4">
                    Er multi-cloud strategi kan optimeras. Klicka för att se detaljerad analys...
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl border-2 border-purple-200 p-8 mb-12">
          <div className="flex items-start space-x-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Award className="h-8 w-8 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">🚀 AI-mognad och framtida möjligheter</h3>
              <p className="text-slate-700 mb-4">
                Baserat på er datamognad är ni väl positionerade för AI-implementation. Rekommenderade use cases för er:
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700"><strong>Kundservice-automation</strong> - ROI: 6-9 månader</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700"><strong>Document intelligence</strong> - 40-60% effektivisering</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700"><strong>Prediktiv analys</strong> - Ni har redan data-infrastrukturen</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">
            "Så här långt kan en automatisk analys ta er"
          </h2>
          <p className="text-xl text-slate-300 mb-6 max-w-3xl mx-auto">
            För att faktiskt genomföra dessa besparingar behöver ni rätt kompetens och verktyg
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8 max-w-2xl mx-auto">
            <p className="text-lg text-slate-200 mb-4">
              För att spara <strong className="text-white">{totalSavings.min.toLocaleString('sv-SE')} - {totalSavings.max.toLocaleString('sv-SE')} kr</strong> behöver ni:
            </p>
            <div className="grid md:grid-cols-2 gap-3 text-left text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span>Detaljerad arkitektur-review</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span>Licensaudit med användningsdata</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span>Implementeringsplan</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                <span>Change management</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 mb-8">
            <h3 className="text-2xl font-bold mb-6">Därför väljer företag Sygain:</h3>
            <div className="grid md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-500 p-2 rounded-lg flex-shrink-0">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Oberoende rådgivning</p>
                  <p className="text-sm text-slate-300">Ej bundna till en leverantör</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-blue-500 p-2 rounded-lg flex-shrink-0">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold mb-1">500+ kunder</p>
                  <p className="text-sm text-slate-300">I Norden har redan optimerat</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-blue-500 p-2 rounded-lg flex-shrink-0">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold mb-1">320 000 kr</p>
                  <p className="text-sm text-slate-300">Genomsnittlig besparing år 1</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => alert('Öppnar Calendly/bokningssystem...')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg inline-flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition"
            >
              <Calendar className="h-5 w-5" />
              <span>Boka 30-min samtal med expert</span>
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-bold text-lg inline-flex items-center justify-center space-x-2 transition border-2 border-white/20">
              <Mail className="h-5 w-5" />
              <span>Skicka rapport via e-post</span>
            </button>
          </div>

          <p className="text-sm text-slate-400 mt-6">
            Nästa lediga tid: <strong className="text-white">Imorgon kl 10:00</strong>
          </p>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 mt-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 rounded-full bg-blue-200 border-4 border-white"></div>
              <div className="w-10 h-10 rounded-full bg-green-200 border-4 border-white"></div>
              <div className="w-10 h-10 rounded-full bg-purple-200 border-4 border-white"></div>
            </div>
          </div>
          <blockquote className="text-xl text-slate-700 italic mb-4 max-w-2xl mx-auto">
            "Sygain hjälpte oss identifiera 420 000 kr i besparingar på bara 6 veckor. Deras oberoende perspektiv och djupa expertis var ovärderligt."
          </blockquote>
          <div>
            <p className="font-semibold text-slate-900">Johan Andersson</p>
            <p className="text-sm text-slate-600">IT-chef, Nordic Tech AB</p>
          </div>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            © 2025 Sygain. Alla rättigheter förbehållna.
          </p>
        </div>
      </footer>
    </div>
  );
}