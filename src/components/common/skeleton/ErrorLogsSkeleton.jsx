import { ArrowLeft, AlertCircle } from "lucide-react";

export function ErrorLogsSkeleton() {
    return (
        <div className="space-y-6">
            {/* Header Skeleton */}
            <div className="dealer-card flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex items-start gap-3">
                    <div className="mt-1">
                        <ArrowLeft className="h-5 w-5 text-muted-foreground" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-semibold flex items-center gap-2">
                            <AlertCircle className="h-6 w-6 text-red-600" />
                            Error Logs
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            System errors and failures across all dealerships
                        </p>
                    </div>
                </div>
            </div>

            {/* Stats Overview Skeleton - 2 columns on mobile, 4 on desktop */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="dealer-card animate-pulse">
                        <div className="h-4 bg-muted rounded w-24 mb-2"></div>
                        <div className="h-8 bg-muted rounded w-16 mt-1"></div>
                    </div>
                ))}
            </div>

            {/* Error Logs Table Skeleton */}
            <div className="dealer-card">
                <div className="mb-4">
                    <div className="h-6 bg-muted rounded w-48 animate-pulse"></div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full border border-border rounded-md overflow-hidden">
                        <thead className="bg-muted">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-medium">Date</th>
                                <th className="px-4 py-3 text-left text-sm font-medium">
                                    Account/Store
                                </th>
                                <th className="px-4 py-3 text-left text-sm font-medium">
                                    Error Type
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((row) => (
                                <tr
                                    key={row}
                                    className="border-t border-border animate-pulse"
                                >
                                    <td className="px-4 py-3">
                                        <div className="h-4 bg-muted rounded w-20"></div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="h-4 bg-muted rounded w-32"></div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="h-6 bg-muted rounded-full w-36"></div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-4 pt-4 border-t border-border">
                    <div className="h-4 bg-muted rounded w-40 animate-pulse"></div>
                </div>
            </div>
        </div>
    );
}