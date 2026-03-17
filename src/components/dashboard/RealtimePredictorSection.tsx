import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Zap, Music } from 'lucide-react';
import { DashboardCard } from './DashboardCard';

const moodMeta: Record<string, { emoji: string; colorVar: string }> = {
  Happy: { emoji: '😊', colorVar: 'hsl(var(--mood-happy))' },
  Calm: { emoji: '😌', colorVar: 'hsl(var(--mood-calm))' },
  Energetic: { emoji: '⚡', colorVar: 'hsl(var(--mood-energetic))' },
  Sad: { emoji: '😢', colorVar: 'hsl(var(--mood-sad))' },
};

const sliders = [
  { name: 'valence', label: 'Valence', default: 0.5, desc: 'Musical positivity' },
  { name: 'energy', label: 'Energy', default: 0.5, desc: 'Intensity & activity' },
  { name: 'danceability', label: 'Danceability', default: 0.5, desc: 'Rhythm suitability' },
  { name: 'acousticness', label: 'Acousticness', default: 0.5, desc: 'Acoustic confidence' },
  { name: 'tempo', label: 'Tempo', default: 120, min: 40, max: 220, desc: 'BPM' },
  { name: 'loudness', label: 'Loudness', default: -8, min: -60, max: 0, desc: 'Volume (dB)' },
];

function predictRealtime(vals: Record<string, number>) {
  const v = vals.valence ?? 0.5;
  const e = vals.energy ?? 0.5;
  const d = vals.danceability ?? 0.5;
  const a = vals.acousticness ?? 0.5;
  const t = Math.min((vals.tempo ?? 120) / 200, 1);
  const l = 1 + (vals.loudness ?? -8) / 60;

  const rawHappy = v * 0.45 + d * 0.2 + (1 - a) * 0.1 + t * 0.1 + e * 0.15;
  const rawCalm = (1 - e) * 0.35 + a * 0.25 + l * 0.15 + v * 0.15 + (1 - d) * 0.1;
  const rawEnergetic = e * 0.4 + d * 0.2 + t * 0.15 + l * 0.15 + (1 - a) * 0.1;
  const rawSad = (1 - v) * 0.4 + a * 0.2 + (1 - e) * 0.2 + (1 - d) * 0.1 + (1 - l) * 0.1;

  const scores = [rawHappy, rawCalm, rawEnergetic, rawSad];
  const exp = scores.map(s => Math.exp(s * 3));
  const total = exp.reduce((a, b) => a + b, 0);
  const probs = exp.map(s => s / total);

  const labels = ['Happy', 'Calm', 'Energetic', 'Sad'] as const;
  const maxIdx = probs.indexOf(Math.max(...probs));

  return {
    mood: labels[maxIdx],
    probabilities: Object.fromEntries(labels.map((l, i) => [l, probs[i]])),
  };
}

export const RealtimePredictorSection = () => {
  const [values, setValues] = useState<Record<string, number>>(
    Object.fromEntries(sliders.map(s => [s.name, s.default]))
  );

  const prediction = predictRealtime(values);
  const meta = moodMeta[prediction.mood];

  const handleChange = (name: string, val: number) => {
    setValues(prev => ({ ...prev, [name]: val }));
  };

  const sortedProbs = Object.entries(prediction.probabilities).sort(([, a], [, b]) => b - a);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">⚡ Real-Time Mood Prediction</h2>
        <p className="text-muted-foreground">Adjust audio features and watch the mood prediction update instantly</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sliders */}
        <DashboardCard className="lg:col-span-2" title="Audio Features" icon={Music}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {sliders.map(s => {
              const min = s.min ?? 0;
              const max = s.max ?? 1;
              const step = max <= 1 ? 0.01 : 1;
              const pct = ((values[s.name] - min) / (max - min)) * 100;
              return (
                <div key={s.name}>
                  <div className="flex justify-between items-baseline mb-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{s.label}</label>
                    <span className="text-sm font-mono tabular-nums text-foreground">{max <= 1 ? values[s.name].toFixed(2) : Math.round(values[s.name])}</span>
                  </div>
                  <div className="relative">
                    <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-primary"
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.1 }}
                      />
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      step={step}
                      value={values[s.name]}
                      onChange={e => handleChange(s.name, parseFloat(e.target.value))}
                      className="absolute inset-0 w-full h-2 opacity-0 cursor-pointer"
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </DashboardCard>

        {/* Live prediction */}
        <div className="space-y-4">
          <DashboardCard>
            <div className="text-center py-4">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Live</span>
              </div>
              <motion.div
                key={prediction.mood}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="text-5xl mb-2"
              >
                {meta.emoji}
              </motion.div>
              <motion.h3
                key={`label-${prediction.mood}`}
                initial={{ y: 5, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-2xl font-extrabold text-foreground"
              >
                {prediction.mood}
              </motion.h3>
              <p className="text-xs text-muted-foreground mt-1">
                {(prediction.probabilities[prediction.mood] * 100).toFixed(1)}% confidence
              </p>
            </div>
          </DashboardCard>

          <DashboardCard title="Probabilities">
            <div className="space-y-3">
              {sortedProbs.map(([label, value]) => {
                const m = moodMeta[label];
                return (
                  <div key={label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-foreground">{label}</span>
                      <span className="font-mono tabular-nums text-muted-foreground">{(value * 100).toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        animate={{ width: `${value * 100}%` }}
                        transition={{ duration: 0.15 }}
                        style={{ backgroundColor: m?.colorVar }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </DashboardCard>

          {/* Mood meter visualization */}
          <DashboardCard title="Mood Space">
            <div className="relative w-full aspect-square max-w-[200px] mx-auto">
              <div className="absolute inset-0 rounded-full border-2 border-border" />
              <div className="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground font-semibold">Energetic</div>
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground font-semibold">Calm</div>
              <div className="absolute left-1 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground font-semibold">Sad</div>
              <div className="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground font-semibold">Happy</div>
              {/* Dot representing current mood position */}
              <motion.div
                className="absolute w-4 h-4 rounded-full border-2 border-card"
                style={{ backgroundColor: meta.colorVar }}
                animate={{
                  left: `${((values.valence ?? 0.5) * 80 + 10)}%`,
                  top: `${((1 - (values.energy ?? 0.5)) * 80 + 10)}%`,
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              />
            </div>
          </DashboardCard>
        </div>
      </div>
    </motion.div>
  );
};
