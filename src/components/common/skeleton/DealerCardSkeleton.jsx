import { Skeleton } from "../../ui/skeleton";

export function DealerCardSkeleton() {
    return (
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex-1">
                    {/* Dealer name and status */}
                    <div className="flex items-center gap-3 mb-1">
                        <Skeleton className="h-7 w-48" />
                        <Skeleton className="h-5 w-16 rounded-full" />
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-2 mb-4">
                        <Skeleton className="h-6 w-20" />
                        <Skeleton className="h-6 w-24" />
                        <Skeleton className="h-6 w-16" />
                    </div>

                    <Skeleton className="h-4 w-40 mb-6" />

                    {/* Stats grid */}
                    <div className="max-w-3xl">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="bg-muted/30 p-3 rounded-lg border border-border/50 space-y-2">
                                    <div className="flex items-center gap-2">
                                        <Skeleton className="h-4 w-4 rounded-full" />
                                        <Skeleton className="h-3 w-16" />
                                    </div>
                                    <Skeleton className="h-6 w-10" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Action Button */}
                <Skeleton className="h-12 w-40 rounded-lg" />
            </div>
        </div>
    );
}
