import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ListMusic, Sparkles, Loader2, AlertCircle, Play, Plus, Music } from 'lucide-react';
import { DashboardCard } from './DashboardCard';
import { supabase } from '@/integrations/supabase/client';

interface PlaylistSong {
  name: string;
  artist: string;
  mood: string;
  reason: string;
}

interface PlaylistResult {
  playlistName: string;
  description: string;
  songs: PlaylistSong[];
}

const moodOptions = [
  { value: 'Happy', emoji: '😊', desc: 'Upbeat & joyful tracks' },
  { value: 'Calm', emoji: '😌', desc: 'Relaxing & peaceful vibes' },
  { value: 'Energetic', emoji: '⚡', desc: 'High-energy bangers' },
  { value: 'Sad', emoji: '😢', desc: 'Melancholic & emotional' },
];

const moodBadgeClass: Record<string, string> = {
  Happy: 'bg-warning-light text-warning',
  Calm: 'bg-success-light text-success',
  Energetic: 'bg-destructive/10 text-destructive',
  Sad: 'bg-indigo-light text-primary',
};

export const PlaylistGeneratorSection = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [songCount, setSongCount] = useState(10);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PlaylistResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!selectedMood) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('generate-playlist', {
        body: { mood: selectedMood, count: songCount },
      });
      if (fnError) throw new Error(fnError.message);
      if (data?.error) throw new Error(data.error);
      setResult(data as PlaylistResult);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">🎶 Mood Playlist Generator</h2>
        <p className="text-muted-foreground">Select a mood and generate a curated playlist instantly</p>
      </header>

      {/* Mood Selector */}
      <DashboardCard title="Choose Your Mood" icon={ListMusic}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {moodOptions.map(m => (
            <button
              key={m.value}
              onClick={() => setSelectedMood(m.value)}
              className={`p-4 rounded-xl border-2 transition-all text-center ${
                selectedMood === m.value
                  ? 'border-primary bg-indigo-light shadow-md scale-[1.02]'
                  : 'border-border hover:border-muted-foreground/30 hover:bg-secondary'
              }`}
            >
              <div className="text-3xl mb-2">{m.emoji}</div>
              <div className="font-bold text-sm text-foreground">{m.value}</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">{m.desc}</div>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Songs</label>
            <select
              value={songCount}
              onChange={e => setSongCount(Number(e.target.value))}
              className="bg-secondary border border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/30 outline-none"
            >
              {[5, 10, 15, 20].map(n => (
                <option key={n} value={n}>{n} songs</option>
              ))}
            </select>
          </div>
          <button
            onClick={handleGenerate}
            disabled={loading || !selectedMood}
            className="flex-1 sm:flex-none px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Generate Playlist
          </button>
        </div>
      </DashboardCard>

      {error && (
        <DashboardCard>
          <div className="flex items-center gap-3 text-destructive">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        </DashboardCard>
      )}

      {/* Generated Playlist */}
      <AnimatePresence>
        {result && (
          <motion.div
            key="playlist"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <DashboardCard>
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-indigo-light flex items-center justify-center shrink-0">
                  <Music className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-foreground">{result.playlistName}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{result.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">{result.songs.length} tracks</p>
                </div>
              </div>

              <div className="space-y-1">
                {result.songs.map((song, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors group"
                  >
                    <span className="text-sm font-bold text-muted-foreground/40 tabular-nums w-6 text-right">{i + 1}</span>
                    <div className="w-8 h-8 rounded-md bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <Play className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{song.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-xs font-semibold shrink-0 ${moodBadgeClass[song.mood] || 'bg-secondary text-secondary-foreground'}`}>
                      {song.mood}
                    </span>
                  </motion.div>
                ))}
              </div>
            </DashboardCard>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
