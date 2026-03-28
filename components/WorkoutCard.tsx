'use client';

import { useState } from 'react';
import { getExercises } from '@/lib/workout';
import { WorkoutData } from '@/lib/storage';

interface Props {
  workout: WorkoutData;
  onExerciseToggle: (exerciseId: string) => void;
  onSaveResults: (results: { pushups: number; squats: number; plankDuration: number }) => void;
}

export default function WorkoutCard({ workout, onExerciseToggle, onSaveResults }: Props) {
  const [showResults, setShowResults] = useState(false);
  const [pushups, setPushups] = useState(workout.results?.pushups || 0);
  const [squats, setSquats] = useState(workout.results?.squats || 0);
  const [plankDuration, setPlankDuration] = useState(workout.results?.plankDuration || 0);

  const exercises = getExercises(workout.type);
  const completedCount = exercises.filter(ex => workout.exercises[ex.id as keyof typeof workout.exercises]).length;
  const totalCount = exercises.length;
  const allCompleted = completedCount === totalCount;
  const progressPercent = (completedCount / totalCount) * 100;

  const handleSave = () => {
    onSaveResults({ pushups, squats, plankDuration });
    setShowResults(false);
  };

  if (workout.type === 'rest') {
    return (
      <div className="card p-6">
        <div className="text-center py-8">
          <div className="text-6xl mb-4">😌</div>
          <h2 className="text-2xl font-bold mb-2">Rest Day</h2>
          <p className="text-zinc-400">Take it easy today. Recovery is important!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold capitalize">{workout.type} Workout</h2>
          <p className="text-sm text-zinc-400 mt-1">{completedCount} of {totalCount} completed</p>
        </div>
        <div className="relative w-16 h-16">
          <svg className="transform -rotate-90 w-16 h-16">
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="6"
              fill="none"
              className="text-zinc-800"
            />
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="6"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 28}`}
              strokeDashoffset={`${2 * Math.PI * 28 * (1 - progressPercent / 100)}`}
              className="text-blue-500 transition-all duration-500"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-bold">{completedCount}/{totalCount}</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-3 mb-6">
        {exercises.map((exercise) => {
          const isCompleted = workout.exercises[exercise.id as keyof typeof workout.exercises];
          return (
            <label
              key={exercise.id}
              className={`checkbox-item ${isCompleted ? 'completed' : ''}`}
            >
              <div className="relative">
                <input
                  type="checkbox"
                  checked={isCompleted}
                  onChange={() => onExerciseToggle(exercise.id)}
                  className="sr-only"
                />
                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-200 ${
                  isCompleted 
                    ? 'bg-green-500 border-green-500' 
                    : 'border-zinc-600'
                }`}>
                  {isCompleted && (
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>
              <span className={`flex-1 font-medium transition-colors ${isCompleted ? 'text-green-400' : ''}`}>
                {exercise.name}
              </span>
            </label>
          );
        })}
      </div>

      {allCompleted && !showResults && !workout.results && (
        <button
          onClick={() => setShowResults(true)}
          className="btn-primary"
        >
          Log Your Results
        </button>
      )}

      {showResults && (
        <div className="space-y-4 p-6 bg-zinc-800 rounded-xl border border-zinc-700">
          <h3 className="text-lg font-bold mb-4">Enter Your Results</h3>
          
          {workout.type === 'fullbody' && (
            <>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Push-ups</label>
                <input
                  type="number"
                  value={pushups}
                  onChange={(e) => setPushups(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  placeholder="0"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Squats</label>
                <input
                  type="number"
                  value={squats}
                  onChange={(e) => setSquats(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  placeholder="0"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Plank Duration (seconds)</label>
                <input
                  type="number"
                  value={plankDuration}
                  onChange={(e) => setPlankDuration(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  placeholder="0"
                />
              </div>
            </>
          )}

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold py-3 rounded-xl transition-all duration-200 active:scale-[0.98]"
            >
              Save
            </button>
            <button
              onClick={() => setShowResults(false)}
              className="flex-1 bg-zinc-700 hover:bg-zinc-600 active:bg-zinc-500 text-white font-semibold py-3 rounded-xl transition-all duration-200 active:scale-[0.98]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {workout.results && (
        <div className="p-6 bg-gradient-to-br from-green-900/40 to-green-950/40 rounded-xl border border-green-800">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-green-400">Workout Completed!</h3>
          </div>
          <div className="space-y-2 text-zinc-300">
            {workout.type === 'fullbody' && (
              <>
                <div className="flex justify-between py-2 border-b border-zinc-800">
                  <span>Push-ups</span>
                  <span className="font-bold">{workout.results.pushups}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-zinc-800">
                  <span>Squats</span>
                  <span className="font-bold">{workout.results.squats}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span>Plank</span>
                  <span className="font-bold">{workout.results.plankDuration}s</span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
