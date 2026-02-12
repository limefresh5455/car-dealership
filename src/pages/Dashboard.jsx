import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { SearchBar } from '../components/dashboard/SearchBar';
import { ErrorBanner } from '../components/dashboard/ErrorBanner';
import { DealerCard } from '../components/dashboard/DealerCard';
import { DealerCardSkeleton } from '../components/common/skeleton/DealerCardSkeleton';
import { useDealers } from '../hooks/useDealer';
import { useErrorCount } from '../hooks/useErrorCounter';
import { Plus, Loader2, RefreshCw, AlertCircle } from 'lucide-react';

export function Dashboard() {
  const navigate = useNavigate();
  const {
    dealers,
    error,
    isLoading,
    fetchDealers,
    searchDealers,
  } = useDealers();
  const { count: total_records } = useErrorCount();

  const handleViewDashboard = (dealerId) => {
    navigate(`/dashboard/dealer-dashboard/${dealerId}`);
  };

  const handleViewErrorLogs = () => {
    console.log('View error logs');
  };

  return (
    <div className="space-y-6">
      {/* Top Actions Row */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <SearchBar onSearch={searchDealers} isLoading={isLoading} onClear={fetchDealers} />

        <div className="flex items-center gap-3 self-end lg:self-auto">
          <ErrorBanner
            total_records={total_records}
            onViewLogs={handleViewErrorLogs}
          />

          <Button
            onClick={() => navigate('/dashboard/add-dealer')}
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add New Dealer</span>
          </Button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="grid gap-4 animate-in fade-in duration-500">
          {[1, 2, 3].map((i) => (
            <DealerCardSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Error State */}
      {!isLoading && error && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <AlertCircle className="h-12 w-12 text-destructive" />
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">Failed to load dealers</h3>
            <p className="text-muted-foreground mb-4">{error}. Please Logout</p>
            <Button onClick={fetchDealers} className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && dealers.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">No dealers found</h3>
            <p className="text-muted-foreground mb-4">
              Get started by adding your first dealer
            </p>
            <Button onClick={() => navigate('/dashboard/add-dealer')} className="gap-2">
              <Plus className="h-4 w-4" />
              Add New Dealer
            </Button>
          </div>
        </div>
      )}

      {/* Dealer Cards */}
      {!isLoading && !error && dealers.length > 0 && (
        <div className="grid gap-4">
          {dealers.map((dealer) => (
            <DealerCard
              key={dealer.id}
              dealer={dealer}
              onViewDashboard={handleViewDashboard}
            />
          ))}
        </div>
      )}
    </div>
  );
}