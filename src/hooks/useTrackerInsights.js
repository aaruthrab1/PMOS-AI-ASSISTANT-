import { useEffect, useMemo } from 'react';
import { useGlobal } from '../context/GlobalContext.jsx';
import { generateTrackerInsights } from '../utils/trackerInsights.js';

export function useTrackerInsights() {
  const {
    periodLogs, sleepLogs, moodLogs, metabolicLogs,
    setTrackerInsights,
  } = useGlobal();

  const computed = useMemo(
    () => generateTrackerInsights({ periodLogs, sleepLogs, moodLogs, metabolicLogs }),
    [periodLogs, sleepLogs, moodLogs, metabolicLogs]
  );

  useEffect(() => {
    setTrackerInsights(computed);
  }, [computed, setTrackerInsights]);

  return computed;
}
