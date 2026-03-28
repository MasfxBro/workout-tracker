'use client';

import { useState, useEffect } from 'react';
import { getCurrentPhase } from '@/lib/workout';
import { dbService } from '@/lib/db';

const PHASE_GOALS = [
  'Build foundation and form',
  'Increase endurance',
  'Build strength',
  'Peak performance',
];

export default function PhaseCard() {
  const [phase, setPhase] = useState(1);
  const [monthInPhase, setMonthInPhase] = useState(1);

  useEffect(() => {
    loadPhase();
  }, []);

  const loadPhase = async () => {
    const profile = await dbService.getProfile();
    if (profile) {
      const { phase: p, monthInPhase: m } = getCurrentPhase(profile.startDate);
      setPhase(p);
      setMonthInPhase(m);
    }
  };

  return (
    <div className="card bg-gradient-to-br from-blue-900/50 to-blue-950/50 p-6 border-blue-800/50">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xs text-blue-400 uppercase tracking-wide mb-2">Current Phase</h3>
          <p className="text-3xl font-bold">Phase {phase}</p>
        </div>
        <div className="text-right bg-blue-900/50 px-3 py-2 rounded-lg">
          <p className="text-xs text-blue-400 mb-1">Progress</p>
          <p className="text-lg font-bold">Month {monthInPhase}/3</p>
        </div>
      </div>
      
      <div className="w-full bg-blue-950/50 rounded-full h-3 mb-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-blue-500 to-blue-400 h-3 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${(monthInPhase / 3) * 100}%` }}
        />
      </div>
      
      <p className="text-sm text-blue-200 font-medium">🎯 {PHASE_GOALS[phase - 1]}</p>
    </div>
  );
}
