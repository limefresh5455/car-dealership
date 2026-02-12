import { Skeleton } from "../../ui/skeleton";

export function DealerSkeleton() {
    return (
        <div className="space-y-8 animate-pulse">
            {/* Header Area */}
            <div className="dealer-card flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex items-start gap-3">
                    <Skeleton className="h-8 w-8 rounded-full mt-1" />
                    <div>
                        <Skeleton className="h-8 w-64 mb-2" />
                        <Skeleton className="h-4 w-32" />
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <Skeleton className="h-10 w-40" />
                    <Skeleton className="h-10 w-44" />
                    <Skeleton className="h-10 w-32" />
                </div>
            </div>

            {/* Content Area */}
            <div className="dealer-card space-y-8">
                <div>
                    <Skeleton className="h-6 w-40 mb-6" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="space-y-2">
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-5 w-48" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="border-t border-border" />

                <Skeleton className="h-12 w-full rounded-md" />
                <Skeleton className="h-10 w-32" />
            </div>

            {/* Conversation Logs Skeleton */}
            <div className="dealer-card">
                <Skeleton className="h-6 w-48 mb-4" />
                <div className="space-y-3">
                    <Skeleton className="h-10 w-full" />
                    {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-16 w-full" />
                    ))}
                </div>
            </div>
        </div>
    );
}
