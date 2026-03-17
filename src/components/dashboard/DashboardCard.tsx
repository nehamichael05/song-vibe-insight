import { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';

interface DashboardCardProps {
  children: ReactNode;
  title?: string;
  icon?: LucideIcon;
  className?: string;
}

export const DashboardCard = ({ children, title, icon: Icon, className = "" }: DashboardCardProps) => (
  <div className={`bg-card rounded-xl shadow-card p-6 transition-shadow hover:shadow-card-hover ${className}`}>
    {title && (
      <div className="flex items-center gap-2 mb-5">
        {Icon && <Icon className="w-4 h-4 text-primary" />}
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
      </div>
    )}
    {children}
  </div>
);

interface StatCardProps {
  label: string;
  value: string;
  subtext?: string;
  icon?: LucideIcon;
}

export const StatCard = ({ label, value, subtext, icon: Icon }: StatCardProps) => (
  <DashboardCard>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-3xl font-bold tracking-tight mt-1 text-card-foreground tabular-nums">{value}</p>
        {subtext && <p className="text-xs text-muted-foreground mt-2">{subtext}</p>}
      </div>
      {Icon && (
        <div className="w-10 h-10 rounded-lg bg-indigo-light flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
      )}
    </div>
  </DashboardCard>
);
