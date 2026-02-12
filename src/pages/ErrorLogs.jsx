import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { dealerService } from "../services/dealerService";
import { useToast } from "../hooks/useToast";
import { ErrorLogsSkeleton } from "../components/common/skeleton/ErrorLogsSkeleton";

export function ErrorLogs() {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [errorLogs, setErrorLogs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [pagination, setPagination] = useState({
        page: 1,
        pageSize: 10,
        totalRecords: 0,
        totalPages: 1,
    });

    useEffect(() => {
        const fetchErrorLogs = async () => {
            setIsLoading(true);
            try {
                const response = await dealerService.getErrorLogs(
                    pagination.page,
                    pagination.pageSize
                );

                const mappedData = response.data.map((log, index) => ({
                    id: index + 1 + (pagination.page - 1) * pagination.pageSize,
                    date: log.date,
                    account: log.account_store || "—",
                    errorType: log.error_type || "Unknown Error",
                }));

                setErrorLogs(mappedData);
                setPagination({
                    page: response.page,
                    pageSize: response.pageSize,
                    totalRecords: response.totalRecords,
                    totalPages: response.totalPages,
                });
            } catch (error) {
                console.error("Error fetching logs:", error);
                toast({
                    title: "Error loading logs",
                    description: error?.message || "Failed to fetch error logs",
                    variant: "destructive",
                });
                setErrorLogs([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchErrorLogs();
    }, [pagination.page, toast]);

    const stats = {
        totalErrors: pagination.totalRecords,
        vinApiFailures: errorLogs.filter((log) =>
            log.errorType?.toLowerCase().includes("vin api failure")
        ).length,
        feed404Errors: errorLogs.filter((log) =>
            log.errorType?.toLowerCase().includes("404")
        ).length,
        databaseFailures: errorLogs.filter((log) =>
            log.errorType?.toLowerCase().includes("database failure")
        ).length,
    };

    const getErrorTypeColor = (errorType = "") => {
        const lowerErrorType = errorType.toLowerCase();

        if (lowerErrorType.includes("vin api failure")) {
            return "text-red-600 bg-red-50 border-red-200";
        } else if (lowerErrorType.includes("404") || lowerErrorType.includes("inventory feed")) {
            return "text-orange-600 bg-orange-50 border-orange-200";
        } else if (lowerErrorType.includes("database failure") || lowerErrorType.includes("oem")) {
            return "text-yellow-600 bg-yellow-50 border-yellow-200";
        } else if (lowerErrorType.includes("non vdp")) {
            return "text-blue-600 bg-blue-50 border-blue-200";
        }
        return "text-gray-600 bg-gray-50 border-gray-200";
    };

    if (isLoading) {
        return <ErrorLogsSkeleton />;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="dealer-card flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex items-start gap-3">
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="mt-1 text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>

                    <div>
                        <h1 className="text-2xl font-semibold flex items-center gap-2">
                            <AlertCircle className="h-6 w-6 text-red-600" />
                            Error Logs
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Failures across all dealerships and system errors
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="dealer-card">
                    <p className="text-sm text-muted-foreground">Total Errors</p>
                    <p className="text-2xl font-semibold mt-1">{stats.totalErrors}</p>
                </div>
                <div className="dealer-card">
                    <p className="text-sm text-muted-foreground">VIN API Failures</p>
                    <p className="text-2xl font-semibold mt-1 text-red-600">
                        {stats.vinApiFailures}
                    </p>
                </div>
                <div className="dealer-card">
                    <p className="text-sm text-muted-foreground">Feed 404 Errors</p>
                    <p className="text-2xl font-semibold mt-1 text-orange-600">
                        {stats.feed404Errors}
                    </p>
                </div>
                <div className="dealer-card">
                    <p className="text-sm text-muted-foreground">Database Failures</p>
                    <p className="text-2xl font-semibold mt-1 text-yellow-600">
                        {stats.databaseFailures}
                    </p>
                </div>
            </div>

            <div className="dealer-card">
                <h2 className="text-lg font-semibold mb-4">
                    Error Log Details
                    <span className="text-sm font-normal text-muted-foreground ml-2">
                        ({stats.totalErrors} {stats.totalErrors === 1 ? "error" : "errors"})
                    </span>
                </h2>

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
                            {errorLogs.length > 0 ? (
                                errorLogs.map((log) => (
                                    <tr
                                        key={log.id}
                                        className="border-t border-border hover:bg-accent/30 transition-colors"
                                    >
                                        <td className="px-4 py-3 text-sm whitespace-nowrap">
                                            {log.date}
                                        </td>
                                        <td className="px-4 py-3 text-sm font-medium">
                                            {log.account}
                                        </td>
                                        <td className="px-4 py-3 text-sm">
                                            <span
                                                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getErrorTypeColor(
                                                    log.errorType
                                                )}`}
                                            >
                                                <AlertCircle className="h-3 w-3" />
                                                {log.errorType}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="3"
                                        className="px-4 py-8 text-center text-muted-foreground"
                                    >
                                        No errors found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {errorLogs.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">
                            Showing {errorLogs.length} of {stats.totalErrors} total errors
                            {pagination.totalPages > 1 && ` (Page ${pagination.page} of ${pagination.totalPages})`}
                        </p>

                        {pagination.totalPages > 1 && (
                            <div className="flex gap-2">
                                <button
                                    onClick={() =>
                                        setPagination((prev) => ({
                                            ...prev,
                                            page: Math.max(1, prev.page - 1),
                                        }))
                                    }
                                    disabled={pagination.page === 1}
                                    className="px-3 py-1 text-sm border border-border rounded hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Previous
                                </button>
                                <button
                                    onClick={() =>
                                        setPagination((prev) => ({
                                            ...prev,
                                            page: Math.min(prev.totalPages, prev.page + 1),
                                        }))
                                    }
                                    disabled={pagination.page === pagination.totalPages}
                                    className="px-3 py-1 text-sm border border-border rounded hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}