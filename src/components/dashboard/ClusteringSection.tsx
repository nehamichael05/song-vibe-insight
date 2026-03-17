import { motion } from 'framer-motion';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Cell, Legend } from 'recharts';
import { Settings2, Table } from 'lucide-react';
import { DashboardCard } from './DashboardCard';
import { clusterScatterData, clusterSummary } from '@/data/mockData';

const CLUSTER_COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444'];

export const ClusteringSection = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
    <header>
      <h2 className="text-2xl font-bold tracking-tight text-foreground">Song Clustering</h2>
      <p className="text-muted-foreground">Songs clustered using KMeans with PCA visualization</p>
    </header>

    <DashboardCard title="Song Clusters Based on Audio Features" icon={Settings2}>
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis type="number" dataKey="x" name="PC1" tick={{ fontSize: 11 }} />
            <YAxis type="number" dataKey="y" name="PC2" tick={{ fontSize: 11 }} />
            <Tooltip
              contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: 12 }}
              formatter={(value: number) => value.toFixed(2)}
            />
            {[0, 1, 2, 3].map(cluster => (
              <Scatter
                key={cluster}
                name={`Cluster ${cluster}`}
                data={clusterScatterData.filter(d => d.cluster === cluster)}
                fill={CLUSTER_COLORS[cluster]}
              />
            ))}
            <Legend />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </DashboardCard>

    <DashboardCard title="Cluster Summary — Average Values" icon={Table}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Cluster</th>
              {['danceability', 'energy', 'loudness', 'acousticness', 'instrumentalness', 'valence', 'tempo'].map(col => (
                <th key={col} className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clusterSummary.map(row => (
              <tr key={row.cluster} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                <td className="py-3 px-3">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: CLUSTER_COLORS[row.cluster] }} />
                    <span className="font-semibold text-foreground">Cluster {row.cluster}</span>
                  </span>
                </td>
                <td className="py-3 px-3 text-right font-mono tabular-nums">{row.danceability}</td>
                <td className="py-3 px-3 text-right font-mono tabular-nums">{row.energy}</td>
                <td className="py-3 px-3 text-right font-mono tabular-nums">{row.loudness}</td>
                <td className="py-3 px-3 text-right font-mono tabular-nums">{row.acousticness}</td>
                <td className="py-3 px-3 text-right font-mono tabular-nums">{row.instrumentalness}</td>
                <td className="py-3 px-3 text-right font-mono tabular-nums">{row.valence}</td>
                <td className="py-3 px-3 text-right font-mono tabular-nums">{row.tempo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardCard>
  </motion.div>
);
