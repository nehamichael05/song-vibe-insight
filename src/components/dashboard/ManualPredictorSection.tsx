import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, RotateCcw } from 'lucide-react';
import { DashboardCard } from './DashboardCard';

const fields = [
  { name: 'popularity', placeholder: '65', min: 0, max: 100, step: 1, hint: '0–100' },
  { name: 'duration_ms', placeholder: '210000', min: 0, max: 600000, step: 1000, hint: 'ms' },
  { name: 'danceability', placeholder: '0.75', min: 0, max: 1, step: 0.01, hint: '0–1' },
  { name: 'loudness', placeholder: '-5.2', min: -60, max: 0, step: 0.1, hint: 'dB' },
  { name: 'speechiness', placeholder: '0.05', min: 0, max: 1, step: 0.01, hint: '0–1' },
  { name: 'acousticness', placeholder: '0.15', min: 0, max: 1, step: 0.01, hint: '0–1' },
  { name: 'instrumentalness', placeholder: '0.00', min: 0, max: 1, step: 0.01, hint: '0–1' },
  { name: 'liveness', placeholder: '0.12', min: 0, max: 1, step: 0.01, hint: '0–1' },
  { name: 'tempo', placeholder: '120.0', min: 0, max: 250, step: 0.1, hint: 'BPM' },
  { name: 'valence', placeholder: '0.65', min: 0, max: 1, step: 0.01, hint: '0–1' },
  { name: 'energy', placeholder: '0.70', min: 0, max: 1, step: 0.01, hint: '0–1' },
  { name: 'mode', placeholder: '1', min: 0, max: 1, step: 1, hint: '0 or 1' },
  { name: 'key', placeholder: '5', min: 0, max: 11, step: 1, hint: '0–11' },
  { name: 'time_signature', placeholder: '4', min: 1, max: 7, step: 1, hint: '1–7' },
  { name: 'explicit', placeholder: '0', min: 0, max: 1, step: 1, hint: '0 or 1' },
];

const moodMeta: Record<string, { emoji: string; colorVar: string }> = {
  Happy: { emoji: '😊', colorVar: 'hsl(var(--mood-happy))' },
  Calm: { emoji: '😌', colorVar: 'hsl(var(--mood-calm))' },
  Energetic: { emoji: '⚡', colorVar: 'hsl(var(--mood-energetic))' },
  Sad: { emoji: '😢', colorVar: 'hsl(var(--mood-sad))' },
};

type FormValues = Record<string, string>;

function predictMood(values: FormValues) {
  const v = (name: string) => parseFloat(values[name] || '0') || 0;
  const valence = v('valence');
  const energy = v('energy');
  const danceability = v('danceability');
  const acousticness = v('acousticness');
  const loudness = v('loudness');
  const tempo = v('tempo');

  // Simulated probability model based on valence & energy (mirrors the labeling logic)
  // plus secondary features for nuance
  const rawHappy = valence * 0.45 + danceability * 0.2 + (1 - acousticness) * 0.1 + Math.min(tempo / 200, 1) * 0.1 + energy * 0.15;
  const rawCalm = (1 - energy) * 0.35 + acousticness * 0.25 + (1 - Math.abs(loudness) / 60) * 0.15 + valence * 0.15 + (1 - danceability) * 0.1;
  const rawEnergetic = energy * 0.4 + danceability * 0.2 + Math.min(tempo / 200, 1) * 0.15 + (1 + loudness / 60) * 0.15 + (1 - acousticness) * 0.1;
  const rawSad = (1 - valence) * 0.4 + acousticness * 0.2 + (1 - energy) * 0.2 + (1 - danceability) * 0.1 + (Math.abs(loudness) / 60) * 0.1;

  // Softmax-like normalization
  const scores = [rawHappy, rawCalm, rawEnergetic, rawSad];
  const expScores = scores.map(s => Math.exp(s * 3));
  const total = expScores.reduce((a, b) => a + b, 0);
  const probs = expScores.map(s => s / total);

  const labels = ['Happy', 'Calm', 'Energetic', 'Sad'] as const;
  const maxIdx = probs.indexOf(Math.max(...probs));

  return {
    mood: labels[maxIdx],
    probabilities: labels.map((label, i) => ({
      label,
      value: probs[i],
      color: moodMeta[label].colorVar,
    })),
  };
}

export const ManualPredictorSection = () => {
  const [values, setValues] = useState<FormValues>({});
  const [result, setResult] = useState<ReturnType<typeof predictMood> | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (name: string, val: string) => {
    setValues(prev => ({ ...prev, [name]: val }));
    if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    for (const f of fields) {
      const raw = values[f.name]?.trim();
      if (!raw) { newErrors[f.name] = 'Required'; continue; }
      const num = parseFloat(raw);
      if (isNaN(num)) { newErrors[f.name] = 'Invalid'; continue; }
      if (num < f.min || num > f.max) { newErrors[f.name] = `${f.min}–${f.max}`; }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePredict = () => {
    if (!validate()) return;
    setResult(predictMood(values));
  };

  const handleReset = () => {
    setValues({});
    setResult(null);
    setErrors({});
  };

  const predicted = result !== null;
  const meta = predicted ? moodMeta[result.mood] : null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">Manual Predictor</h2>
        <p className="text-muted-foreground">Input audio features to predict the mood of a song</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DashboardCard className="lg:col-span-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {fields.map(f => (
              <div key={f.name}>
                <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                  {f.name} <span className="text-muted-foreground/50 normal-case font-normal">({f.hint})</span>
                </label>
                <input
                  type="number"
                  step={f.step}
                  min={f.min}
                  max={f.max}
                  placeholder={f.placeholder}
                  value={values[f.name] || ''}
                  onChange={e => handleChange(f.name, e.target.value)}
                  className={`w-full bg-secondary border rounded-lg px-3 py-2 text-sm font-mono focus:ring-2 focus:ring-primary/30 outline-none transition-all ${
                    errors[f.name] ? 'border-destructive' : 'border-border'
                  }`}
                />
                {errors[f.name] && <p className="text-[10px] text-destructive mt-0.5">{errors[f.name]}</p>}
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-6">
            <button
              onClick={handlePredict}
              className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              <PlayCircle className="w-4 h-4" /> Predict Mood
            </button>
            {predicted && (
              <button
                onClick={handleReset}
                className="px-4 py-3 rounded-lg border border-border text-muted-foreground hover:bg-secondary transition-all flex items-center gap-2 text-sm"
              >
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
            )}
          </div>
        </DashboardCard>

        <div className="space-y-4">
          <DashboardCard title="Prediction Result">
            <AnimatePresence mode="wait">
              {predicted && meta ? (
                <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <div className="text-center py-4">
                    <div className="text-5xl mb-2">{meta.emoji}</div>
                    <h4 className="text-2xl font-extrabold text-foreground">{result.mood}</h4>
                    <p className="text-sm text-muted-foreground">Confidence: {(result.probabilities.find(p => p.label === result.mood)!.value * 100).toFixed(1)}%</p>
                  </div>
                  <div className="space-y-3 mt-4">
                    {result.probabilities.map(p => (
                      <div key={p.label}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="font-medium text-foreground">{p.label}</span>
                          <span className="font-mono tabular-nums text-muted-foreground">{(p.value * 100).toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${p.value * 100}%` }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            style={{ backgroundColor: p.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8 text-muted-foreground text-sm">
                  Fill in features and click Predict
                </motion.div>
              )}
            </AnimatePresence>
          </DashboardCard>
        </div>
      </div>
    </motion.div>
  );
};
