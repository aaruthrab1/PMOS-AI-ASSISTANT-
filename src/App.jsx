import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { GlobalProvider, useGlobal } from './context/GlobalContext.jsx';
import TopHeader from './components/layout/TopHeader.jsx';
import BottomNav from './components/layout/BottomNav.jsx';
import SettingsModal from './components/shared/SettingsModal.jsx';
import OnboardingFlow from './components/onboarding/OnboardingFlow.jsx';
import HomeTab from './components/home/HomeTab.jsx';
import QuizScreen from './components/quiz/QuizScreen.jsx';
import TrackerTab from './components/tracker/TrackerTab.jsx';
import AndrogenCheckin from './components/androgen/AndrogenCheckin.jsx';
import CareTab from './components/care/CareTab.jsx';
import ChatTab from './components/chat/ChatTab.jsx';
import { PageMotion } from './components/shared/motion.jsx';

function AppShell() {
  const { onboardingCompleted } = useGlobal();
  const [activeTab, setActiveTab] = useState('home');
  const [settingsOpen, setSettingsOpen] = useState(false);

  if (!onboardingCompleted) {
    return (
      <OnboardingFlow
        onComplete={({ startQuiz }) => {
          if (startQuiz) setActiveTab('quiz');
        }}
      />
    );
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'home':
        return <HomeTab onGoQuiz={() => setActiveTab('quiz')} onGoChat={() => setActiveTab('chat')} />;
      case 'quiz':
        return <QuizScreen onGoTracker={() => setActiveTab('tracker')} />;
      case 'tracker':
        return <TrackerTab />;
      case 'androgen':
        return <AndrogenCheckin />;
      case 'care':
        return <CareTab />;
      case 'chat':
        return <ChatTab />;
      default:
        return <HomeTab onGoQuiz={() => setActiveTab('quiz')} onGoChat={() => setActiveTab('chat')} />;
    }
  };

  return (
    <div className="app-shell">
      <TopHeader activeTab={activeTab} onSettingsOpen={() => setSettingsOpen(true)} />
      <main>
        <AnimatePresence mode="wait">
          <PageMotion key={activeTab}>
            {renderTab()}
          </PageMotion>
        </AnimatePresence>
      </main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      {settingsOpen && <SettingsModal onClose={() => setSettingsOpen(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <GlobalProvider>
      <AppShell />
    </GlobalProvider>
  );
}
