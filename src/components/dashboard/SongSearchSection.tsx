import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Music, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { DashboardCard } from './DashboardCard';
import { supabase } from '@/integrations/supabase/client';

interface SimilarSong {
  name: string;
  artist: string;
  mood: string;
}

interface PredictionResult {
  song: string;
  artist: string;
  predictedMood: string;
  probabilities: Record<string, number>;
  moodExplanation: string;
  similarSongs: SimilarSong[];
}

const moodMeta: Record<string, { emoji: string; colorVar: string }> = {
  Happy: { emoji: '😊', colorVar: 'hsl(var(--mood-happy))' },
  Calm: { emoji: '😌', colorVar: 'hsl(var(--mood-calm))' },
  Energetic: { emoji: '⚡', colorVar: 'hsl(var(--mood-energetic))' },
  Sad: { emoji: '😢', colorVar: 'hsl(var(--mood-sad))' },
};

const moodBadgeClass: Record<string, string> = {
  Happy: 'bg-warning-light text-warning',
  Calm: 'bg-success-light text-success',
  Energetic: 'bg-destructive/10 text-destructive',
  Sad: 'bg-indigo-light text-primary',
};

export const SongSearchSection = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async () => {
    const trimmed = query.trim();
    if (!trimmed || trimmed.length > 200) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('predict-song', {
        body: { songName: trimmed },
      });

      if (fnError) throw new Error(fnError.message);
      if (data?.error) throw new Error(data.error);

      setResult(data as PredictionResult);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const meta = result ? moodMeta[result.predictedMood] || moodMeta.Happy : null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">🎵 Song Mood Finder</h2>
        <p className="text-muted-foreground">Enter a song name to predict its mood and discover similar vibes</p>
      </header>

      {/* Search */}
      <DashboardCard>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Music className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="e.g. Blinding Lights - The Weeknd"
              value={query}
              maxLength={200}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !loading && handlePredict()}
              className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary/30 outline-none transition-all"
            />
          </div>
          <button
            onClick={handlePredict}
            disabled={loading || !query.trim()}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-all disabled:opacity-50 flex items-center gap-2 whitespace-nowrap"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Predict
          </button>
        </div>
      </DashboardCard>

      {/* Error */}
      {error && (
        <DashboardCard>
          <div className="flex items-center gap-3 text-destructive">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        </DashboardCard>
      )}

      {/* Results */}
      <AnimatePresence>
        {result && meta && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Mood Prediction Card */}
            <DashboardCard className="lg:col-span-1">
              <div className="text-center py-4">
                <div className="text-5xl mb-3">{meta.emoji}</div>
                <h3 className="text-2xl font-extrabold text-foreground">{result.predictedMood}</h3>
                <p className="text-xs text-muted-foreground mt-1">{result.song}</p>
                <p className="text-xs text-muted-foreground">{result.artist}</p>
              </div>

              {/* Probability Bars */}
              <div className="space-y-3 mt-4">
                {Object.entries(result.probabilities)
                  .sort(([, a], [, b]) => b - a)
                  .map(([label, value]) => {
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
                            initial={{ width: 0 }}
                            animate={{ width: `${value * 100}%` }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            style={{ backgroundColor: m?.colorVar || 'hsl(var(--primary))' }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>

              {/* Explanation */}
              <p className="text-xs text-muted-foreground mt-5 leading-relaxed italic">
                "{result.moodExplanation}"
              </p>
            </DashboardCard>

            {/* Similar Songs */}
            <DashboardCard className="lg:col-span-2" title="Similar Vibe Songs" icon={Music}>
              <div className="space-y-2">
                {result.similarSongs.map((song, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-muted-foreground/40 tabular-nums w-6 text-right">{i + 1}</span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{song.name}</p>
                        <p className="text-xs text-muted-foreground">{song.artist}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-xs font-semibold ${moodBadgeClass[song.mood] || 'bg-secondary text-secondary-foreground'}`}>
                      {song.mood}
                    </span>
                  </div>
                ))}
              </div>
            </DashboardCard>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
