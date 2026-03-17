import { Music, Brain, Target, Layers, BarChart3 } from 'lucide-react';
import { StatCard } from './DashboardCard';

export const OverviewCards = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
    <StatCard label="Total Songs" value="12,482" subtext="+12% from base set" icon={Music} />
    <StatCard label="Mood Classes" value="4" subtext="Happy, Calm, Energetic, Sad" icon={Target} />
    <StatCard label="Model" value="RF" subtext="Random Forest Classifier" icon={Brain} />
    <StatCard label="Task Type" value="Multi" subtext="Multi-class Classification" icon={Layers} />
    <StatCard label="Extra Analysis" value="2" subtext="Feature Importance + Clustering" icon={BarChart3} />
  </div>
);
