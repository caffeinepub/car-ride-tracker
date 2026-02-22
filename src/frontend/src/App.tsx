import { useEffect, useState } from 'react';
import { useHeading, useElapsedTime, useLogRide } from './hooks/useQueries';
import EditableHeading from './components/EditableHeading';
import { Button } from './components/ui/button';
import { Car, Clock } from 'lucide-react';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

function App() {
  const { data: initialElapsedSeconds, isLoading: isLoadingElapsed } = useElapsedTime();
  const { data: heading, isLoading: isLoadingHeading } = useHeading();
  const logRide = useLogRide();
  
  const [currentSeconds, setCurrentSeconds] = useState<number>(0);

  // Initialize and update the counter
  useEffect(() => {
    if (initialElapsedSeconds !== undefined) {
      setCurrentSeconds(Number(initialElapsedSeconds));
    }
  }, [initialElapsedSeconds]);

  // Increment counter every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleLogRide = async () => {
    try {
      await logRide.mutateAsync();
      setCurrentSeconds(0);
      toast.success('Car ride logged!', {
        description: 'Timer has been reset to zero.',
      });
    } catch (error) {
      toast.error('Failed to log ride', {
        description: 'Please try again.',
      });
    }
  };

  const formatTime = (seconds: number): string => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (days > 0) {
      return `${days}d ${hours}h ${mins}m ${secs}s`;
    } else if (hours > 0) {
      return `${hours}h ${mins}m ${secs}s`;
    } else if (mins > 0) {
      return `${mins}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  const isLoading = isLoadingElapsed || isLoadingHeading;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Toaster />
      
      {/* Header */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent">
            <Car className="w-6 h-6 text-accent-foreground" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Car Ride Tracker</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <div className="bg-card border border-border rounded-3xl shadow-2xl overflow-hidden">
            {/* Heading Section */}
            <div className="bg-gradient-to-br from-accent/20 to-accent/5 p-8 border-b border-border/40">
              {isLoading ? (
                <div className="h-12 bg-muted/50 rounded-lg animate-pulse" />
              ) : (
                <EditableHeading initialHeading={heading || 'When was my last car ride?'} />
              )}
            </div>

            {/* Counter Section */}
            <div className="p-12 text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Clock className="w-8 h-8 text-muted-foreground" />
                <p className="text-lg font-medium text-muted-foreground uppercase tracking-wider">
                  Time Elapsed
                </p>
              </div>

              {isLoading ? (
                <div className="h-32 bg-muted/50 rounded-lg animate-pulse mb-8" />
              ) : (
                <div className="mb-8">
                  <div className="text-7xl md:text-8xl font-black tracking-tight text-foreground mb-2 tabular-nums">
                    {currentSeconds.toLocaleString()}
                  </div>
                  <div className="text-2xl font-semibold text-muted-foreground">
                    {formatTime(currentSeconds)}
                  </div>
                </div>
              )}

              {/* Log Button */}
              <Button
                onClick={handleLogRide}
                disabled={logRide.isPending || isLoading}
                size="lg"
                className="text-lg px-8 py-6 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
              >
                {logRide.isPending ? (
                  <>
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                    Logging...
                  </>
                ) : (
                  <>
                    <Car className="w-5 h-5 mr-2" />
                    Log Car Ride
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card/30 backdrop-blur-sm py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} · Built with love using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'car-ride-tracker'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
