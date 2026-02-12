import { Button } from "../../components/ui/button";
import { DealerCardSkeleton } from "../../components/common/skeleton/DealerCardSkeleton";
import { ArrowUpRight, MessageSquare, MousePointer2, Clock, Car, Tag } from "lucide-react";
import { StatCard } from "../../components/common/StatCard";

export function DealerCard({ dealer, onViewDashboard, isLoading }) {
  if (isLoading) return <DealerCardSkeleton />;

  const isActive = dealer.isActive === true || dealer.isActive === "true" || dealer.is_active === true;

  const brands = Array.isArray(dealer.brands)
    ? dealer.brands
    : dealer.brands
      ? [dealer.brands]
      : [];

  const stats = dealer.stats ? {
    chatSessions: dealer.stats.chatSessions ?? 0,
    vdpsClicked: dealer.stats.vdpsClicked ?? 0,
    chatTime: typeof dealer.stats.chatTime === 'string'
      ? parseFloat(dealer.stats.chatTime) || 0
      : dealer.stats.chatTime ?? 0,
    testDrives: dealer.stats.testDrives ?? 0,
  } : {
    chatSessions: dealer.chat_sessions ?? 0,
    vdpsClicked: dealer.vdp_clicks ?? 0,
    chatTime: dealer.chat_time_hours ?? 0,
    testDrives: dealer.total_test_drive ?? 0,
  };

  // console.log('Dealer data:', dealer);
  // console.log('Mapped stats:', stats);

  return (
    <div className="group relative bg-card p-4 sm:p-6 rounded-xl border border-border shadow-sm transition-all hover:shadow-md hover:border-primary/20 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex-1 w-full">
          <div className="flex flex-wrap items-center gap-3 mb-1">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground truncate max-w-[250px] sm:max-w-none">
              {dealer.name || "N/A"}
            </h3>

            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${isActive
              ? "bg-green-500/10 text-green-600 border border-green-200"
              : "bg-red-500/10 text-red-600 border border-red-200"
              }`}>
              {isActive ? "Active" : "Inactive"}
            </span>
          </div>

          {brands.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2 mb-4">
              {brands.map((brand, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-primary bg-primary/5 px-2 py-1 rounded border border-primary/10"
                >
                  <Tag size={10} className="text-primary" />
                  {brand}
                </span>
              ))}
            </div>
          )}

          <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6 font-medium">Performance • Last 30 Days</p>

          <div className="w-full">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
              <StatCard label="Chat Sessions" value={stats.chatSessions} icon={<MessageSquare size={16} />} />
              <StatCard label="VDPs Clicked" value={stats.vdpsClicked} icon={<MousePointer2 size={16} />} />
              <StatCard label="Chat Time" value={stats.chatTime} icon={<Clock size={16} />} suffix="m" />
              <StatCard label="Test Drives" value={stats.testDrives} icon={<Car size={16} />} />
            </div>
          </div>
        </div>

        <Button
          onClick={() => onViewDashboard(dealer.id)}
          className="w-full lg:w-auto bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm px-6 py-3 h-12 lg:h-auto font-bold rounded-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
        >
          <span>View Dashboard</span>
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}