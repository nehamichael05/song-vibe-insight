import { useState } from 'react';
import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import { DashboardCard } from './DashboardCard';

const fields = [
  { name: 'popularity', placeholder: '65', type: 'number' },
  { name: 'duration_ms', placeholder: '210000', type: 'number' },
  { name: 'danceability', placeholder: '0.75', type: 'number' },
  { name: 'loudness', placeholder: '-5.2', type: 'number' },
  { name: 'speechiness', placeholder: '0.05', type: 'number' },
  { name: 'acousticness', placeholder: '0.15', type: 'number' },
  { name: 'instrumentalness', placeholder: '0.00', type: 'number' },
  { name: 'liveness', placeholder: '0.12', type: 'number' },
  { name: 'tempo', placeholder: '120.0', type: 'number' },
  { name: 'mode', placeholder: '1', type: 'number' },
  { name: 'key', placeholder: '5', type: 'number' },
  { name: 'time_signature', placeholder: '4', type: 'number' },
  { name: 'explicit', placeholder: '0', type: 'number' },
];

const mockPrediction = {
  mood: 'Happy',
  emoji: '😊',
  probabilities: [
    { label: 'Happy', value: 0.72, color: '#F59E0B' },
    { label: 'Calm', value: 0.12, color: '#10B981' },
    { label: 'Energetic', value: 0.11, color: '#EF4444' },
    { label: 'Sad', value: 0.05, color: '#6366F1' },
  ],
};

export const ManualPredictorSection = () => {
  const [predicted, setPredicted] = useState(false);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">Manual Predictor</h2>
        <p className="text-muted-foreground">Input audio features to simulate a mood prediction</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DashboardCard className="lg:col-span-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {fields.map(f => (
              <div key={f.name}>
                <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">{f.name}</label>
                <input
                  type="number"
                  step="any"
                  placeholder={f.placeholder}
                  className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm font-mono focus:ring-2 focus:ring-primary/30 outline-none transition-all"
                />
              </div>
            ))}
          </div>
          <button
            onClick={() => setPredicted(true)}
            className="w-full mt-6 bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2"
          >
            <PlayCircle className="w-4 h-4" /> Predict Mood
          </button>
        </DashboardCard>

        <div className="space-y-4">
          <DashboardCard title="Prediction Result">
            {predicted ? (
              <>
                <div className="text-center py-4">
                  <div className="text-5xl mb-2">{mockPrediction.emoji}</div>
                  <h4 className="text-2xl font-extrabold text-foreground">{mockPrediction.mood}</h4>
                  <p className="text-sm text-muted-foreground">Confidence: {(mockPrediction.probabilities[0].value * 100).toFixed(1)}%</p>
                </div>
                <div className="space-y-3 mt-4">
                  {mockPrediction.probabilities.map(p => (
                    <div key={p.label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-foreground">{p.label}</span>
                        <span className="font-mono tabular-nums text-muted-foreground">{(p.value * 100).toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${p.value * 100}%`, backgroundColor: p.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-8 text-muted-foreground text-sm">
                Fill in features and click Predict
              </div>
            )}
          </DashboardCard>
        </div>
      </div>
    </motion.div>
  );
};
