import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { BarChart3 } from 'lucide-react';
import { DashboardCard } from './DashboardCard';
import { moodDistributionData } from '@/data/mockData';

export const MoodDistributionSection = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
    <header>
      <h2 className="text-2xl font-bold tracking-tight text-foreground">Mood Distribution</h2>
      <p className="text-muted-foreground">Distribution of mood labels across the dataset</p>
    </header>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <DashboardCard title="Donut Chart" icon={BarChart3}>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={moodDistributionData} innerRadius={65} outerRadius={95} paddingAngle={4} dataKey="value" stroke="none">
                {moodDistributionData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </DashboardCard>

      <DashboardCard title="Bar Chart" icon={BarChart3}>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={moodDistributionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
                {moodDistributionData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </DashboardCard>
    </div>
  </motion.div>
);
