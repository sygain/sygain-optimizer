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
      type: 'multi',
      title: 'Vilka av dessa utmaningar känner ni igen?',
      subtitle: '(Välj upp till 3)',
      maxSelections: 3,
      options: [
        { value: 'high-costs', label: 'För höga molnkostnader' },
        { value: 'unused-licenses', label: 'Oanvända licenser' },
        { value: 'no-overview', label: 'Svårt att få överblick' },
        { value: 'inefficient', label: 'Ineffektiv arkitektur' },
        { value: 'compliance', label: 'Säkerhet och compliance' },
        { value: 'dont-know', label: 'Vet ej var vi ska börja' }
      ]
    },
    {
      id: 'purchaseMethod',
      type: 'single',
      title: 'Hur köper ni era moln- och licenstjänster idag?',
      options: [
        { value: 'direct', label: 'Direkt från leverantör (Microsoft, AWS, Google)' },
        { value: 'partner', label: 'Via partner/återförsäljare' },
        { value: 'mixed', label: 'Blandat' },
        { value: 'unknown', label: 'Vet ej' }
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
      id: 'payment_plan',
      type: 'single',
      title: 'Vilken betalningsplan använder ni för era molntjänster?',
      options: [
        { value: 'payg', label: 'Pay-as-you-go (on-demand)' },
        { value: 'reserved', label: 'Reserved Instances / Savings Plans' },
        { value: 'ea', label: 'Enterprise Agreement (EA)' },
        { value: 'csp', label: 'CSP (Cloud Solution Provider)' },
        { value: 'unknown', label: 'Vet ej' }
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
      subtitle: '(Välj upp till 3)',
      maxSelections: 3,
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
              <img src="https://sygain.se/wp-content/uploads/2025/03/logo-20-mars-v2.png" alt="Sygain" className="h-8" />
            </div>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Zap className="h-4 w-4" />
            <span>Gratis moln- &amp; licensanalys på 5 minuter</span>
          </div>

          <h1 className="text-5xl font-bold text-slate-900 leading-tight mb-6">
            Betalar ni mer än ni borde för <span className="text-blue-600">moln och licenser?</span>
          </h1>

          <p className="text-xl text-slate-600 mb-4">
            Små och medelstora företag i Norden betalar i snitt <strong className="text-slate-900">20–35 % för mycket</strong> för sin moln- och IT-miljö.
          </p>
          <p className="text-xl text-slate-600 mb-8">
            En normal SMB kan spara <strong className="text-slate-900">100 000 – 500 000 kr per år</strong> – utan att byta leverantör.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
            <button
              onClick={onStart}
              className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 transition shadow-lg hover:shadow-xl"
            >
              <span>Starta din analys</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition" />
            </button>
          </div>

          <p className="text-sm text-slate-500 mb-8">
            🔍 Oberoende analys – vi säljer inte mer konsumtion &nbsp;&nbsp;🤝 Vi arbetar på kundens sida, inte hyperscalerns.
          </p>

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center mb-12">
            {[
              "https://sygain.se/wp-content/uploads/2025/03/TD-SYNNEX.png",
              "https://sygain.se/wp-content/uploads/2025/03/Microsoft-partner.png",
              "https://sygain.se/wp-content/uploads/2025/03/aws-partner.jpg",
              "https://sygain.se/wp-content/uploads/2025/03/Adobe-partner-1.png",
              "https://sygain.se/wp-content/uploads/2025/03/google-partner-logo.png",
              "https://sygain.se/wp-content/uploads/2025/03/IBM-Silver-partner.png"
            ].map((src, i) => (
              <img key={i} src={src} alt="Partner" className="h-10 object-contain grayscale hover:grayscale-0 transition" />
            ))}
          </div>

          <div className="text-center">
            <p className="text-slate-600 text-lg mb-6">
              <strong className="text-slate-900">100+ nöjda kunder</strong> i Norden
            </p>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-6 items-center justify-items-center">
              {[
                "https://sygain.se/wp-content/uploads/2025/03/SvFF_1_rgb.jpg",
                "https://sygain.se/wp-content/uploads/2025/03/190605-statskontoret-800x464-1.jpg",
                "https://sygain.se/wp-content/uploads/2025/03/ATG-logo.jpg",
                "https://sygain.se/wp-content/uploads/2025/03/folktandvarden-logo.png",
                "https://sygain.se/wp-content/uploads/2025/03/Sthlm_lans_landsting.jpg",
                "https://www.ledarna.se/490ac5/globalassets/illustrationer-och-loggor/ledarna-logo.svg?width=420&quality=90"
              ].map((src, i) => (
                <img key={i} src={src} alt="Kund" className="h-10 object-contain grayscale hover:grayscale-0 transition" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}function TeaserQuestionsPage({ questions, currentQ, setCurrentQ, answers, setAnswers, onComplete }: any) {
  const question = questions[currentQ];
  const totalQuestions = questions.length;
  const progress = ((currentQ + 1) / totalQuestions) * 100;

  const handleSingle = (value: string) => {
    setAnswers({ ...answers, [question.id]: value });
  };

  const handleMulti = (value: string) => {
    const current = answers[question.id] || [];
    const max = question.maxSelections || 999;
    if (current.includes(value)) {
      setAnswers({ ...answers, [question.id]: current.filter((v: string) => v !== value) });
    } else if (current.length < max) {
      setAnswers({ ...answers, [question.id]: [...current, value] });
    }
  };

  const canProceed = () => {
    const ans = answers[question.id];
    if (!ans) return false;
    if (question.type === 'multi') return ans.length > 0;
    return true;
  };

  const handleNext = () => {
    if (currentQ < totalQuestions - 1) {
      setCurrentQ(currentQ + 1);
      window.scrollTo(0, 0);
    } else {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <img src="https://sygain.se/wp-content/uploads/2025/03/logo-20-mars-v2.png" alt="Sygain" className="h-8" />
            <span className="text-sm text-slate-500">Fråga {currentQ + 1} av {totalQuestions}</span>
          </div>
        </div>
      </header>

      <div className="w-full bg-slate-200 h-1">
        <div className="bg-blue-600 h-1 transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>

      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">{question.title}</h2>
          {question.subtitle && <p className="text-slate-500 mb-6">{question.subtitle}</p>}

          <div className="space-y-3 mb-8">
            {question.options.map((opt: any) => {
              const isSelected = question.type === 'single'
                ? answers[question.id] === opt.value
                : (answers[question.id] || []).includes(opt.value);
              return (
                <button
                  key={opt.value}
                  onClick={() => question.type === 'single' ? handleSingle(opt.value) : handleMulti(opt.value)}
                  className={`w-full text-left px-5 py-4 rounded-xl border-2 transition font-medium ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-slate-200 hover:border-blue-300 text-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex justify-between">
            {currentQ > 0 ? (
              <button onClick={() => setCurrentQ(currentQ - 1)} className="flex items-center space-x-2 text-slate-500 hover:text-slate-700">
                <ArrowLeft className="h-4 w-4" />
                <span>Tillbaka</span>
              </button>
            ) : <div />}
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition ${
                canProceed()
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>{currentQ < totalQuestions - 1 ? 'Nästa' : 'Se resultat'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoadingScreen() {
  const [step, setStep] = React.useState(0);
  const steps = [
    'Analyserar er molnmiljö...',
    'Beräknar optimeringsmöjligheter...',
    'Jämför med nordiska benchmark...',
    'Sammanställer rekommendationer...'
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-8" />
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Analyserar era svar...</h2>
        <div className="space-y-3">
          {steps.map((s, i) => (
            <div key={i} className={`flex items-center space-x-3 transition-all duration-500 ${i <= step ? 'opacity-100' : 'opacity-20'}`}>
              <CheckCircle className={`h-5 w-5 flex-shrink-0 ${i <= step ? 'text-green-500' : 'text-slate-300'}`} />
              <span className={`text-sm ${i <= step ? 'text-slate-700' : 'text-slate-400'}`}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TeaserResultsPage({ onUnlock }: { onUnlock: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <img src="https://sygain.se/wp-content/uploads/2025/03/logo-20-mars-v2.png" alt="Sygain" className="h-8" />
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <CheckCircle className="h-4 w-4" />
            <span>Preliminär analys klar</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-3">Vi har hittat optimeringsmöjligheter</h2>
          <p className="text-slate-600">Baserat på era svar ser vi tydliga besparingsmöjligheter i er IT-miljö.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-sm">
            <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <div className="text-3xl font-bold text-slate-900 mb-1">15-40%</div>
            <div className="text-sm text-slate-500">Potentiell kostnadsbesparing</div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-sm">
            <Zap className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
            <div className="text-3xl font-bold text-slate-900 mb-1">3 områden</div>
            <div className="text-sm text-slate-500">Identifierade förbättringsområden</div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-sm">
            <Award className="h-8 w-8 text-green-500 mx-auto mb-3" />
            <div className="text-3xl font-bold text-slate-900 mb-1">320 000 kr</div>
            <div className="text-sm text-slate-500">Genomsnittlig besparing/år</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900 flex items-center space-x-2">
              <Lock className="h-5 w-5 text-slate-400" />
              <span>Din fullständiga rapport innehåller:</span>
            </h3>
          </div>
          <div className="p-6 space-y-4">
            {[
              'Detaljerad kostnadsanalys per tjänst och plattform',
              'Konkreta sparrekommendationer med ROI-beräkning',
              'Benchmarking mot liknande nordiska företag',
              'Prioriterad åtgärdsplan för de närmaste 90 dagarna',
              'Reserved Instances-kalkyl för omedelbar besparing'
            ].map((item, i) => (
              <div key={i} className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-blue-600" />
                </div>
                <span className="text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onUnlock}
            className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 transition shadow-lg hover:shadow-xl mx-auto"
          >
            <span>Lås upp fullständig analys</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition" />
          </button>
          <p className="text-sm text-slate-500 mt-3">Gratis — tar bara 5 minuter till</p>
        </div>
      </div>
    </div>
  );
}

function EmailGatePage({ email, setEmail, company, setCompany, onSubmit }: any) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center">
      <div className="max-w-md w-full mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <div className="text-center mb-8">
            <img src="https://sygain.se/wp-content/uploads/2025/03/logo-20-mars-v2.png" alt="Sygain" className="h-8 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Nästan klart!</h2>
            <p className="text-slate-600">Fyll i dina uppgifter för att få din fullständiga IT-analys.</p>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Företag</label>
              <input
                type="text"
                value={company}
                onChange={e => setCompany(e.target.value)}
                placeholder="Ditt företagsnamn"
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-slate-900"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">E-postadress</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="din@email.se"
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition text-slate-900"
              />
            </div>
          </div>

          <button
            onClick={onSubmit}
            disabled={!email || !company}
            className={`w-full py-4 rounded-lg font-semibold text-lg transition ${
              email && company
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            Visa min fullständiga analys
          </button>

          <p className="text-xs text-slate-400 text-center mt-4">
            Vi delar aldrig din information med tredje part. Läs vår integritetspolicy.
          </p>
        </div>
      </div>
    </div>
  );
}

function DeepDiveQuestionsPage({ questions, currentQ, setCurrentQ, answers, setAnswers, onComplete }: any) {
  const question = questions[currentQ];
  const totalQuestions = questions.length;
  const progress = ((currentQ + 1) / totalQuestions) * 100;
  const [showTooltip, setShowTooltip] = React.useState(false);

  const handleSingle = (value: string) => {
    setAnswers({ ...answers, [question.id]: value });
  };

  const handleMulti = (value: string) => {
    const current = answers[question.id] || [];
    const max = question.maxSelections || 999;
    if (current.includes(value)) {
      setAnswers({ ...answers, [question.id]: current.filter((v: string) => v !== value) });
    } else if (current.length < max) {
      setAnswers({ ...answers, [question.id]: [...current, value] });
    }
  };

  const canProceed = () => {
    const ans = answers[question.id];
    if (!ans) return false;
    if (question.type === 'multi') return ans.length > 0;
    return true;
  };

  const sectionLabels: Record<string, string> = {
    cloud: 'Molntjänster',
    licenses: 'Licenser',
    ai: 'AI & Data',
    governance: 'Styrning & Kostnader'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <img src="https://sygain.se/wp-content/uploads/2025/03/logo-20-mars-v2.png" alt="Sygain" className="h-8" />
            <div className="flex items-center space-x-4">
              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                {sectionLabels[question.section]}
              </span>
              <span className="text-sm text-slate-500">Fråga {currentQ + 1} av {totalQuestions}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="w-full bg-slate-200 h-1">
        <div className="bg-blue-600 h-1 transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>

      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <div className="flex items-start justify-between mb-2">
            <h2 className="text-2xl font-bold text-slate-900 flex-1">{question.title}</h2>
            {question.tooltip && (
              <div className="relative ml-3 flex-shrink-0">
                <button onClick={() => setShowTooltip(!showTooltip)} className="text-slate-400 hover:text-blue-600">
                  <Info className="h-5 w-5" />
                </button>
                {showTooltip && (
                  <div className="absolute right-0 top-8 bg-slate-900 text-white text-sm rounded-lg p-3 w-64 z-10">
                    {question.tooltip}
                  </div>
                )}
              </div>
            )}
          </div>
          {question.subtitle && <p className="text-slate-500 mb-6">{question.subtitle}</p>}

          <div className="space-y-3 mb-8">
            {question.options.map((opt: any) => {
              const isSelected = question.type === 'single'
                ? answers[question.id] === opt.value
                : (answers[question.id] || []).includes(opt.value);
              return (
                <button
                  key={opt.value}
                  onClick={() => question.type === 'single' ? handleSingle(opt.value) : handleMulti(opt.value)}
                  className={`w-full text-left px-5 py-4 rounded-xl border-2 transition font-medium ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-slate-200 hover:border-blue-300 text-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex justify-between">
            {currentQ > 0 ? (
              <button onClick={() => { setCurrentQ(currentQ - 1); window.scrollTo(0, 0); }} className="flex items-center space-x-2 text-slate-500 hover:text-slate-700">
                <ArrowLeft className="h-4 w-4" />
                <span>Tillbaka</span>
              </button>
            ) : <div />}
            <button
              onClick={() => {
                if (currentQ < totalQuestions - 1) {
                  setCurrentQ(currentQ + 1);
                  window.scrollTo(0, 0);
                } else {
                  onComplete();
                }
              }}
              disabled={!canProceed()}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition ${
                canProceed()
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>{currentQ < totalQuestions - 1 ? 'Nästa' : 'Se fullständig analys'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinalResultsPage({ company }: { company: string }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <img src="https://sygain.se/wp-content/uploads/2025/03/logo-20-mars-v2.png" alt="Sygain" className="h-8" />
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <CheckCircle className="h-4 w-4" />
            <span>Analys klar</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            IT-analys för {company || 'ditt företag'}
          </h2>
          <p className="text-slate-600">Baserat på era svar har vi identifierat följande optimeringsmöjligheter.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-sm">
            <BarChart3 className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <div className="text-3xl font-bold text-blue-600 mb-1">15-40%</div>
            <div className="text-sm text-slate-500">Estimerad kostnadsbesparing</div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-sm">
            <Target className="h-8 w-8 text-green-500 mx-auto mb-3" />
            <div className="text-3xl font-bold text-green-600 mb-1">90 dagar</div>
            <div className="text-sm text-slate-500">Till första synliga resultat</div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-sm">
            <TrendingUp className="h-8 w-8 text-purple-500 mx-auto mb-3" />
            <div className="text-3xl font-bold text-purple-600 mb-1">3-5x ROI</div>
            <div className="text-sm text-slate-500">Förväntad avkastning år 1</div>
          </div>
        </div>

        <div className="space-y-6 mb-10">
          {[
            {
              icon: <Cloud className="h-6 w-6 text-blue-600" />,
              title: 'Molnoptimering',
              description: 'Vi identifierar oanvända resurser, felaktig dimensionering och möjligheter för Reserved Instances som kan ge 20-40% besparing på er compute-kostnad.',
              priority: 'Hög prioritet'
            },
            {
              icon: <Shield className="h-6 w-6 text-green-600" />,
              title: 'Licensoptimering',
              description: 'Genomgång av era M365- och SaaS-licenser avslöjar ofta 20-30% oanvända licenser som kan avvecklas eller nedgraderas.',
              priority: 'Medel prioritet'
            },
            {
              icon: <Zap className="h-6 w-6 text-yellow-500" />,
              title: 'Governance & Kostnadskontroll',
              description: 'Implementering av budgetlarm, tagging-strategi och FinOps-processer ger full kontroll och förutsägbarhet i era IT-kostnader.',
              priority: 'Medel prioritet'
            }
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-slate-900">{item.title}</h3>
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">{item.priority}</span>
                  </div>
                  <p className="text-slate-600 text-sm">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-3">Redo att börja optimera?</h3>
          <p className="text-blue-100 mb-6">Boka ett kostnadsfritt strategimöte med en av våra IT-optimeringsexperter.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center justify-center space-x-2 bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold transition">
              <Calendar className="h-5 w-5" />
              <span>Boka möte</span>
            </button>
            <button className="flex items-center justify-center space-x-2 bg-blue-500 hover:bg-blue-400 text-white px-6 py-3 rounded-lg font-semibold transition">
              <Download className="h-5 w-5" />
              <span>Ladda ner rapport (PDF)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}