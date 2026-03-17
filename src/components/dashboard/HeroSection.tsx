import { motion } from 'framer-motion';
import { Activity, Upload, BarChart3, PlayCircle } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (tab: string) => void;
}

export const HeroSection = ({ onNavigate }: HeroSectionProps) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-4xl mx-auto py-16 lg:py-24"
  >
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
        <Activity className="text-primary-foreground w-5 h-5" />
      </div>
      <span className="text-xs font-bold uppercase tracking-widest text-primary">Machine Learning Project</span>
    </div>
    <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tighter text-foreground mb-6 leading-[1.05]">
      Song Mood<br />Prediction System
    </h1>
    <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl">
      Predict the emotional mood of songs using audio features. A multi-class classification pipeline using Random Forest to decode the emotional DNA of music.
    </p>
    <div className="flex flex-wrap gap-3">
      <button onClick={() => onNavigate('upload')} className="bg-foreground text-background px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-all flex items-center gap-2">
        <Upload className="w-4 h-4" /> Upload Dataset
      </button>
      <button onClick={() => onNavigate('dashboard')} className="bg-card border border-border px-6 py-3 rounded-lg font-semibold hover:bg-secondary transition-all flex items-center gap-2">
        <BarChart3 className="w-4 h-4" /> View Dashboard
      </button>
      <button onClick={() => onNavigate('predictor')} className="bg-card border border-border px-6 py-3 rounded-lg font-semibold hover:bg-secondary transition-all flex items-center gap-2">
        <PlayCircle className="w-4 h-4" /> Try Prediction
      </button>
    </div>
  </motion.div>
);
