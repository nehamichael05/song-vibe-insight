import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';
import { DashboardCard } from './DashboardCard';
import { predictionResults } from '@/data/mockData';

const MoodBadge = ({ mood }: { mood: string }) => {
  const colors: Record<string, string> = {
    Happy: 'bg-warning-light text-warning',
    Calm: 'bg-success-light text-success',
    Energetic: 'bg-destructive/10 text-destructive',
    Sad: 'bg-indigo-light text-primary',
  };
  return <span className={`px-2 py-0.5 rounded-md text-xs font-semibold ${colors[mood] || 'bg-secondary text-secondary-foreground'}`}>{mood}</span>;
};

export const PredictionResultsSection = () => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const perPage = 5;

  const filtered = useMemo(() => {
    let data = predictionResults.filter(r =>
      r.actual.toLowerCase().includes(search.toLowerCase()) ||
      r.predicted.toLowerCase().includes(search.toLowerCase())
    );
    if (sortKey) {
      data = [...data].sort((a, b) => {
        const va = (a as Record<string, unknown>)[sortKey] as number;
        const vb = (b as Record<string, unknown>)[sortKey] as number;
        return sortAsc ? va - vb : vb - va;
      });
    }
    return data;
  }, [search, sortKey, sortAsc]);

  const paged = filtered.slice(page * perPage, (page + 1) * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const toggleSort = (key: string) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">Prediction Results</h2>
        <p className="text-muted-foreground">Sample predictions with probability scores</p>
      </header>

      <DashboardCard>
        <div className="flex items-center gap-2 mb-4">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search moods..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(0); }}
              className="w-full pl-9 pr-3 py-2 bg-secondary border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary/30 outline-none transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actual</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Predicted</th>
                {['prob_happy', 'prob_calm', 'prob_energetic', 'prob_sad'].map(k => (
                  <th key={k} className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground" onClick={() => toggleSort(k)}>
                    <span className="inline-flex items-center gap-1">{k.replace('prob_', 'P_')} <ArrowUpDown className="w-3 h-3" /></span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map(r => (
                <tr key={r.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                  <td className="py-3 px-3"><MoodBadge mood={r.actual} /></td>
                  <td className="py-3 px-3"><MoodBadge mood={r.predicted} /></td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-xs">{r.prob_happy.toFixed(3)}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-xs">{r.prob_calm.toFixed(3)}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-xs">{r.prob_energetic.toFixed(3)}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-xs">{r.prob_sad.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
          <span>Showing {page * perPage + 1}–{Math.min((page + 1) * perPage, filtered.length)} of {filtered.length}</span>
          <div className="flex gap-1">
            <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="p-1.5 rounded-md hover:bg-secondary disabled:opacity-30"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page >= totalPages - 1} className="p-1.5 rounded-md hover:bg-secondary disabled:opacity-30"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </DashboardCard>
    </motion.div>
  );
};
