import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Settings2, ZoomIn, ZoomOut, RotateCcw, Info } from 'lucide-react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend, Cell, ReferenceArea } from 'recharts';
import { DashboardCard } from './DashboardCard';
import { clusterScatterData, clusterSummary } from '@/data/mockData';

const CLUSTER_COLORS = ['hsl(var(--primary))', 'hsl(var(--success))', 'hsl(var(--warning))', 'hsl(var(--destructive))'];
const CLUSTER_NAMES = ['Chill Vibes', 'Acoustic Dreams', 'Party Anthems', 'Mellow Moods'];

const MOOD_MAP: Record<number, string> = { 0: 'Happy', 1: 'Calm', 2: 'Energetic', 3: 'Sad' };

const enrichedData = clusterScatterData.map((d, i) => ({
  ...d,
  id: i,
  songName: `Track ${i + 1}`,
  clusterName: CLUSTER_NAMES[d.cluster],
  mood: MOOD_MAP[d.cluster],
}));

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-card border border-border rounded-lg p-3 shadow-lg text-xs space-y-1">
      <p className="font-bold text-foreground">{d.songName}</p>
      <p className="text-muted-foreground">Cluster: <span className="font-semibold text-foreground">{d.clusterName}</span></p>
      <p className="text-muted-foreground">Mood: <span className="font-semibold">{d.mood}</span></p>
      <p className="text-muted-foreground">PC1: <span className="font-mono">{d.x.toFixed(2)}</span> · PC2: <span className="font-mono">{d.y.toFixed(2)}</span></p>
    </div>
  );
};

export const InteractiveClusterSection = () => {
  const [activeCluster, setActiveCluster] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [selectedPoint, setSelectedPoint] = useState<typeof enrichedData[0] | null>(null);

  const filteredData = useMemo(() =>
    activeCluster !== null ? enrichedData.filter(d => d.cluster === activeCluster) : enrichedData,
    [activeCluster]
  );

  const bounds = useMemo(() => {
    const margin = 1 / zoom;
    const xs = filteredData.map(d => d.x);
    const ys = filteredData.map(d => d.y);
    return {
      xMin: Math.min(...xs) - margin,
      xMax: Math.max(...xs) + margin,
      yMin: Math.min(...ys) - margin,
      yMax: Math.max(...ys) + margin,
    };
  }, [filteredData, zoom]);

  const clusterStats = useMemo(() =>
    [0, 1, 2, 3].map(c => ({
      cluster: c,
      name: CLUSTER_NAMES[c],
      count: enrichedData.filter(d => d.cluster === c).length,
      summary: clusterSummary[c],
    })),
    []
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">🔬 Interactive Song Clusters</h2>
        <p className="text-muted-foreground">Explore song clusters with PCA — click clusters to filter, hover for details</p>
      </header>

      {/* Cluster filter chips */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { setActiveCluster(null); setSelectedPoint(null); }}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
            activeCluster === null ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'
          }`}
        >
          All Clusters
        </button>
        {clusterStats.map(c => (
          <button
            key={c.cluster}
            onClick={() => { setActiveCluster(activeCluster === c.cluster ? null : c.cluster); setSelectedPoint(null); }}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeCluster === c.cluster ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: CLUSTER_COLORS[c.cluster] }} />
            {c.name} ({c.count})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chart */}
        <DashboardCard className="lg:col-span-3" title="PCA Scatter Plot" icon={Settings2}>
          <div className="flex gap-2 mb-3">
            <button onClick={() => setZoom(z => Math.min(z + 0.3, 4))} className="p-1.5 rounded-md bg-secondary hover:bg-secondary/80 transition-colors">
              <ZoomIn className="w-4 h-4 text-muted-foreground" />
            </button>
            <button onClick={() => setZoom(z => Math.max(z - 0.3, 0.5))} className="p-1.5 rounded-md bg-secondary hover:bg-secondary/80 transition-colors">
              <ZoomOut className="w-4 h-4 text-muted-foreground" />
            </button>
            <button onClick={() => { setZoom(1); setActiveCluster(null); setSelectedPoint(null); }} className="p-1.5 rounded-md bg-secondary hover:bg-secondary/80 transition-colors">
              <RotateCcw className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
          <div className="h-[420px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" dataKey="x" name="PC1" domain={[bounds.xMin, bounds.xMax]} tick={{ fontSize: 11 }} tickFormatter={(v: number) => v.toFixed(1)} label={{ value: 'Principal Component 1', position: 'bottom', fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis type="number" dataKey="y" name="PC2" domain={[bounds.yMin, bounds.yMax]} tick={{ fontSize: 11 }} tickFormatter={(v: number) => v.toFixed(1)} label={{ value: 'PC2', angle: -90, position: 'insideLeft', fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip content={<CustomTooltip />} />
                {(activeCluster !== null ? [activeCluster] : [0, 1, 2, 3]).map(cluster => (
                  <Scatter
                    key={cluster}
                    name={CLUSTER_NAMES[cluster]}
                    data={enrichedData.filter(d => d.cluster === cluster)}
                    fill={CLUSTER_COLORS[cluster]}
                    onClick={(data: any) => setSelectedPoint(data)}
                    cursor="pointer"
                  />
                ))}
                <Legend />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>

        {/* Sidebar details */}
        <div className="space-y-4">
          <DashboardCard title="Selected Point" icon={Info}>
            {selectedPoint ? (
              <div className="space-y-3">
                <div className="text-center">
                  <p className="text-lg font-bold text-foreground">{selectedPoint.songName}</p>
                  <span className="inline-block px-2 py-0.5 rounded-md text-xs font-semibold mt-1" style={{ backgroundColor: `${CLUSTER_COLORS[selectedPoint.cluster]}20`, color: CLUSTER_COLORS[selectedPoint.cluster] }}>
                    {selectedPoint.clusterName}
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between"><span className="text-muted-foreground">Mood</span><span className="font-semibold text-foreground">{selectedPoint.mood}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">PC1</span><span className="font-mono text-foreground">{selectedPoint.x.toFixed(3)}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">PC2</span><span className="font-mono text-foreground">{selectedPoint.y.toFixed(3)}</span></div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-6">Click a point on the chart</p>
            )}
          </DashboardCard>

          {activeCluster !== null && (
            <DashboardCard title="Cluster Averages">
              <div className="space-y-2 text-xs">
                {Object.entries(clusterSummary[activeCluster]).filter(([k]) => k !== 'cluster').map(([key, val]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-muted-foreground capitalize">{key}</span>
                    <span className="font-mono text-foreground">{typeof val === 'number' ? val.toFixed(3) : val}</span>
                  </div>
                ))}
              </div>
            </DashboardCard>
          )}
        </div>
      </div>
    </motion.div>
  );
};
