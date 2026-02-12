import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";

export function ConfirmationDialog({
    open,
    title,
    description,
    confirmText = "Confirm",
    cancelText = "Cancel",
    confirmVariant = "danger",
    isLoading = false,
    onCancel,
    onConfirm,
    icon
}) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm">
            <div className="dealer-card max-w-md w-full shadow-2xl">
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    {icon}
                    {title}
                </h3>

                <p className="text-sm text-muted-foreground mb-6">
                    {description}
                </p>

                <div className="flex justify-end gap-3">
                    <Button
                         variant="destructive"
                        onClick={onCancel}
                        disabled={isLoading}
                    >
                        {cancelText}
                    </Button>

                    <Button
                        className={`btn-${confirmVariant} flex items-center gap-2 min-w-[140px] justify-center`}
                        onClick={onConfirm}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Processing...
                            </>
                        ) : (
                            confirmText
                        )}
                    </Button>
                </div>
            </div>
        </div>
    );
}
