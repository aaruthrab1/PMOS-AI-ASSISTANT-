import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { lsGet, lsSet } from '../hooks/useLocalStorage.js';

const GlobalContext = createContext(null);

export function GlobalProvider({ children }) {
  // Theme — always light on first launch; dark only if user explicitly chose it
  const [theme, setThemeState] = useState(() => lsGet('theme', 'light'));

  // Onboarding (first launch)
  const [onboardingCompleted, setOnboardingCompletedState] = useState(
    () => lsGet('onboardingCompleted', false)
  );

  // Settings
  const [simpleLanguage, setSimpleLanguageState] = useState(() => lsGet('simpleLanguage', false));
  const [userRegion, setUserRegionState] = useState(() => lsGet('userRegion', 'north'));
  const [userName, setUserNameState] = useState(() => lsGet('userName', ''));
  const [userAgeRange, setUserAgeRangeState] = useState(() => lsGet('userAgeRange', ''));

  // Quiz
  const [quizResult, setQuizResultState] = useState(() => lsGet('quizResult', null));

  // Health logs
  const [periodLogs, setPeriodLogsState] = useState(() => lsGet('periodLogs', []));
  const [sleepLogs, setSleepLogsState] = useState(() => lsGet('sleepLogs', []));
  const [weightLogs, setWeightLogsState] = useState(() => lsGet('weightLogs', []));
  const [moodLogs, setMoodLogsState] = useState(() => lsGet('moodLogs', []));
  const [metabolicLogs, setMetabolicLogsState] = useState(() => lsGet('metabolicLogs', []));
  const [androgenLogs, setAndrogenLogsState] = useState(() => lsGet('androgenLogs', []));

  // Journey
  const [journeySteps, setJourneyStepsState] = useState(() => lsGet('journeySteps', []));

  // Chat
  const [chatHistory, setChatHistoryState] = useState(() => lsGet('chatHistory', []));

  // Myth deck last result (score persistence)
  const [mythDeckResult, setMythDeckResultState] = useState(() => lsGet('mythDeckResult', null));

  // Weekly insight cache
  const [weeklyInsightCache, setWeeklyInsightCacheState] = useState(() => lsGet('weeklyInsightCache', null));

  // Tracker pattern insights (mood + correlations)
  const [trackerInsights, setTrackerInsightsState] = useState(() => lsGet('trackerInsights', null));

  // ===== Persist-on-change helpers =====
  const setTheme = useCallback((val) => {
    const next = typeof val === 'function' ? val(theme) : val;
    setThemeState(next);
    lsSet('theme', next);
  }, [theme]);

  const setSimpleLanguage = useCallback((val) => {
    setSimpleLanguageState(val);
    lsSet('simpleLanguage', val);
  }, []);

  const setUserRegion = useCallback((val) => {
    setUserRegionState(val);
    lsSet('userRegion', val);
  }, []);

  const setUserName = useCallback((val) => {
    setUserNameState(val);
    lsSet('userName', val);
  }, []);

  const setUserAgeRange = useCallback((val) => {
    setUserAgeRangeState(val);
    lsSet('userAgeRange', val);
  }, []);

  const completeOnboarding = useCallback(() => {
    setOnboardingCompletedState(true);
    lsSet('onboardingCompleted', true);
  }, []);

  const setQuizResult = useCallback((val) => {
    setQuizResultState(val);
    lsSet('quizResult', val);
  }, []);

  const setPeriodLogs = useCallback((val) => {
    const next = typeof val === 'function' ? val(periodLogs) : val;
    setPeriodLogsState(next);
    lsSet('periodLogs', next);
  }, [periodLogs]);

  const setSleepLogs = useCallback((val) => {
    const next = typeof val === 'function' ? val(sleepLogs) : val;
    setSleepLogsState(next);
    lsSet('sleepLogs', next);
  }, [sleepLogs]);

  const setWeightLogs = useCallback((val) => {
    const next = typeof val === 'function' ? val(weightLogs) : val;
    setWeightLogsState(next);
    lsSet('weightLogs', next);
  }, [weightLogs]);

  const setMoodLogs = useCallback((val) => {
    const next = typeof val === 'function' ? val(moodLogs) : val;
    setMoodLogsState(next);
    lsSet('moodLogs', next);
  }, [moodLogs]);

  const setMetabolicLogs = useCallback((val) => {
    const next = typeof val === 'function' ? val(metabolicLogs) : val;
    setMetabolicLogsState(next);
    lsSet('metabolicLogs', next);
  }, [metabolicLogs]);

  const setAndrogenLogs = useCallback((val) => {
    const next = typeof val === 'function' ? val(androgenLogs) : val;
    setAndrogenLogsState(next);
    lsSet('androgenLogs', next);
  }, [androgenLogs]);

  const setJourneySteps = useCallback((val) => {
    const next = typeof val === 'function' ? val(journeySteps) : val;
    setJourneyStepsState(next);
    lsSet('journeySteps', next);
  }, [journeySteps]);

  const setChatHistory = useCallback((val) => {
    const next = typeof val === 'function' ? val(chatHistory) : val;
    setChatHistoryState(next);
    lsSet('chatHistory', next);
  }, [chatHistory]);

  const setMythDeckResult = useCallback((val) => {
    const next = typeof val === 'function' ? val(mythDeckResult) : val;
    setMythDeckResultState(next);
    lsSet('mythDeckResult', next);
  }, [mythDeckResult]);

  const setWeeklyInsightCache = useCallback((val) => {
    setWeeklyInsightCacheState(val);
    lsSet('weeklyInsightCache', val);
  }, []);

  const setTrackerInsights = useCallback((val) => {
    setTrackerInsightsState(val);
    lsSet('trackerInsights', val);
  }, []);

  // Apply theme to html on mount
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  const value = {
    theme, setTheme,
    onboardingCompleted, completeOnboarding,
    simpleLanguage, setSimpleLanguage,
    userRegion, setUserRegion,
    userName, setUserName,
    userAgeRange, setUserAgeRange,
    quizResult, setQuizResult,
    periodLogs, setPeriodLogs,
    sleepLogs, setSleepLogs,
    weightLogs, setWeightLogs,
    moodLogs, setMoodLogs,
    metabolicLogs, setMetabolicLogs,
    androgenLogs, setAndrogenLogs,
    journeySteps, setJourneySteps,
    chatHistory, setChatHistory,
    mythDeckResult, setMythDeckResult,
    weeklyInsightCache, setWeeklyInsightCache,
    trackerInsights, setTrackerInsights,
  };

  return (
    <GlobalContext.Provider value={value}>
      {children}
    </GlobalContext.Provider>
  );
}

export function useGlobal() {
  const ctx = useContext(GlobalContext);
  if (!ctx) throw new Error('useGlobal must be used within GlobalProvider');
  return ctx;
}
