import { motion } from 'framer-motion';
import { CheckCircle2, Target } from 'lucide-react';
import { DashboardCard, StatCard } from './DashboardCard';
import { classificationReport } from '@/data/mockData';

export const ModelPerformanceSection = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
    <header>
      <h2 className="text-2xl font-bold tracking-tight text-foreground">Model Performance</h2>
      <p className="text-muted-foreground">Random Forest Classifier evaluation metrics</p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <DashboardCard className="md:col-span-1">
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-success-light flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-8 h-8 text-success" />
          </div>
          <p className="text-sm font-medium text-muted-foreground">Overall Accuracy</p>
          <p className="text-5xl font-extrabold tracking-tight text-foreground tabular-nums mt-1">94.2%</p>
          <p className="text-xs text-muted-foreground mt-2">on test set (2,496 samples)</p>
        </div>
      </DashboardCard>

      <DashboardCard title="Classification Report" icon={Target} className="md:col-span-2">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Class</th>
                <th className="text-right py-2 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Precision</th>
                <th className="text-right py-2 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Recall</th>
                <th className="text-right py-2 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">F1-Score</th>
                <th className="text-right py-2 px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Support</th>
              </tr>
            </thead>
            <tbody>
              {classificationReport.map(row => (
                <tr key={row.label} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                  <td className="py-3 px-3 font-semibold text-foreground">{row.label}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums">{row.precision.toFixed(2)}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums">{row.recall.toFixed(2)}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums">{row.f1.toFixed(2)}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-muted-foreground">{row.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>
    </div>
  </motion.div>
);
