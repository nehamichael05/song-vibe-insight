import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { Layers } from 'lucide-react';
import { DashboardCard } from './DashboardCard';
import { featureImportanceData } from '@/data/mockData';

export const FeatureImportanceSection = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
    <header>
      <h2 className="text-2xl font-bold tracking-tight text-foreground">Feature Importance</h2>
      <p className="text-muted-foreground">Top audio features contributing to mood prediction</p>
    </header>

    <DashboardCard title="Random Forest Feature Importances" icon={Layers}>
      <div className="h-[420px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart layout="vertical" data={featureImportanceData} margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
            <XAxis type="number" tick={{ fontSize: 11 }} domain={[0, 'auto']} />
            <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 11 }} />
            <Tooltip
              contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: 12 }}
              formatter={(value: number) => [value.toFixed(3), 'Importance']}
            />
            <Bar dataKey="importance" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} barSize={18} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </DashboardCard>
  </motion.div>
);
