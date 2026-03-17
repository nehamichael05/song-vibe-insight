import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { pipelineSteps } from '@/data/mockData';
import { DashboardCard } from './DashboardCard';

export const PipelineSection = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
    <header>
      <h2 className="text-2xl font-bold tracking-tight text-foreground">Processing Pipeline</h2>
      <p className="text-muted-foreground">ML workflow from data loading to prediction</p>
    </header>

    <DashboardCard>
      {/* Desktop horizontal */}
      <div className="hidden lg:block">
        <div className="relative flex justify-between items-start">
          <div className="absolute top-4 left-0 w-full h-0.5 bg-border" />
          <div className="absolute top-4 left-0 w-full h-0.5 bg-primary" />
          {pipelineSteps.map((step, i) => (
            <div key={i} className="flex flex-col items-center z-10 w-24">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-primary text-primary-foreground">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-xs mt-2 font-semibold text-foreground text-center">{step.label}</span>
              <span className="text-[10px] text-muted-foreground text-center mt-1 leading-tight">{step.description}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile vertical */}
      <div className="lg:hidden space-y-4">
        {pipelineSteps.map((step, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold bg-primary text-primary-foreground shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              {i < pipelineSteps.length - 1 && <div className="w-0.5 h-8 bg-primary mt-1" />}
            </div>
            <div className="pt-0.5">
              <p className="text-sm font-semibold text-foreground">{step.label}</p>
              <p className="text-xs text-muted-foreground">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </DashboardCard>
  </motion.div>
);
