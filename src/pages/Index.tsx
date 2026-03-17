import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  Activity, LayoutDashboard, BarChart3, Upload, PlayCircle,
  Database, Layers, Target, Settings2, Menu, X, Sun, Moon, Search
} from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';
import { HeroSection } from '@/components/dashboard/HeroSection';
import { OverviewCards } from '@/components/dashboard/OverviewCards';
import { DataUploadSection } from '@/components/dashboard/DataUploadSection';
import { PipelineSection } from '@/components/dashboard/PipelineSection';
import { MoodDistributionSection } from '@/components/dashboard/MoodDistributionSection';
import { ModelPerformanceSection } from '@/components/dashboard/ModelPerformanceSection';
import { PredictionResultsSection } from '@/components/dashboard/PredictionResultsSection';
import { FeatureImportanceSection } from '@/components/dashboard/FeatureImportanceSection';
import { ClusteringSection } from '@/components/dashboard/ClusteringSection';
import { InteractiveClusterSection } from '@/components/dashboard/InteractiveClusterSection';
import { ManualPredictorSection } from '@/components/dashboard/ManualPredictorSection';
import { DisclaimerSection } from '@/components/dashboard/DisclaimerSection';
import { SongSearchSection } from '@/components/dashboard/SongSearchSection';
import { PlaylistGeneratorSection } from '@/components/dashboard/PlaylistGeneratorSection';
import { RealtimePredictorSection } from '@/components/dashboard/RealtimePredictorSection';

const navItems = [
  { id: 'home', label: 'Home', icon: LayoutDashboard },
  { id: 'dashboard', label: 'Analysis', icon: BarChart3 },
  { id: 'upload', label: 'Dataset', icon: Upload },
  { id: 'pipeline', label: 'Pipeline', icon: Database },
  { id: 'mood', label: 'Mood Dist.', icon: Target },
  { id: 'performance', label: 'Performance', icon: Activity },
  { id: 'predictions', label: 'Predictions', icon: Layers },
  { id: 'features', label: 'Features', icon: Settings2 },
  { id: 'clusters', label: 'Clustering', icon: Settings2 },
  { id: 'predictor', label: 'Predictor', icon: PlayCircle },
  { id: 'realtime', label: 'Live Predict', icon: Activity },
  { id: 'search', label: 'Song Search', icon: Search },
  { id: 'playlist', label: 'Playlist Gen', icon: Layers },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { dark, toggle: toggleTheme } = useTheme();

  const navigate = (tab: string) => {
    setActiveTab(tab);
    setMobileOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans antialiased">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-foreground/20 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-50 flex flex-col transition-transform duration-200 lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-5">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Activity className="text-primary-foreground w-4 h-4" />
              </div>
              <span className="font-bold tracking-tight text-foreground">VibeMetric</span>
            </div>
            <button onClick={() => setMobileOpen(false)} className="lg:hidden p-1 rounded-md hover:bg-secondary">
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-0.5">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === item.id
                    ? 'bg-indigo-light text-primary'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 lg:ml-64 min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-sm border-b border-border h-14 flex items-center px-4 lg:px-8">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-secondary mr-3">
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-sm font-semibold text-foreground capitalize">{navItems.find(n => n.id === activeTab)?.label || 'Home'}</h1>
          <button onClick={toggleTheme} className="ml-auto p-2 rounded-lg hover:bg-secondary transition-colors" aria-label="Toggle theme">
            {dark ? <Sun className="w-4 h-4 text-foreground" /> : <Moon className="w-4 h-4 text-foreground" />}
          </button>
        </header>

        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && <HeroSection key="home" onNavigate={navigate} />}

            {activeTab === 'dashboard' && (
              <div key="dashboard" className="space-y-8">
                <OverviewCards />
                <MoodDistributionSection />
                <ModelPerformanceSection />
                <FeatureImportanceSection />
                <InteractiveClusterSection />
                <DisclaimerSection />
              </div>
            )}

            {activeTab === 'upload' && <DataUploadSection key="upload" />}
            {activeTab === 'pipeline' && <PipelineSection key="pipeline" />}
            {activeTab === 'mood' && <MoodDistributionSection key="mood" />}
            {activeTab === 'performance' && <ModelPerformanceSection key="perf" />}
            {activeTab === 'predictions' && <PredictionResultsSection key="pred" />}
            {activeTab === 'features' && <FeatureImportanceSection key="feat" />}
            {activeTab === 'clusters' && <InteractiveClusterSection key="clust" />}
            {activeTab === 'predictor' && <ManualPredictorSection key="predictor" />}
            {activeTab === 'realtime' && <RealtimePredictorSection key="realtime" />}
            {activeTab === 'search' && <SongSearchSection key="search" />}
            {activeTab === 'playlist' && <PlaylistGeneratorSection key="playlist" />}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Index;
