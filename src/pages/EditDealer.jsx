import { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Loader2 } from "lucide-react";
import { useDealers } from "../hooks/useDealer";

export function EditStoreDialog({ open, onOpenChange, dealerData, onSuccess }) {
    const { updateDealer, isUpdating } = useDealers();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        brands: "",
        desktopPos: "",
        mobilePos: "",
        feedUrl: "",
        crawlTime: "",
    });

    useEffect(() => {
        if (dealerData && open) {
            setFormData({
                name: dealerData.name || "",
                email: dealerData.email || "",
                brands: Array.isArray(dealerData.brands)
                    ? dealerData.brands.join(", ")
                    : dealerData.brands || "",
                desktopPos: dealerData.desktopPos ?? "",
                mobilePos: dealerData.mobilePos ?? "",
                feedUrl: dealerData.inventoryUrl || dealerData.inventory_feed_url || "",
                crawlTime: dealerData.crawlTime || dealerData.crawl_time || "",
            });
        }
    }, [dealerData, open]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleUpdate = async () => {
        const payload = {
            name: formData.name,
            email: formData.email,
            brands: formData.brands.split(",").map((b) => b.trim()).filter(Boolean),
            desktop_position_percent: parseFloat(formData.desktopPos) || 0,
            mobile_position_percent: parseFloat(formData.mobilePos) || 0,
            inventory_feed_url: formData.feedUrl,
            crawl_time: formData.crawlTime,
        };

        const success = await updateDealer(dealerData.id, payload);

        if (success) {
            onOpenChange(false);
            if (onSuccess) {
                onSuccess();
            }
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle>Edit Store Settings</DialogTitle>
                </DialogHeader>

                <div className="overflow-y-auto flex-1 pr-2 pl-2 pb-3 pt-2">
                    {/* Header Details */}
                    <div className="mb-4 p-4 bg-muted rounded-md">
                        <h3 className="font-semibold text-lg">{dealerData?.name || "N/A"}</h3>
                        {/* <p className="text-sm text-muted-foreground">
                            Store ID: <span className="font-medium">{dealerData?.id || 0}</span>
                        </p> */}
                    </div>

                    {/* Store Information Form */}
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="name">Store Name</Label>
                            <Input
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="Enter store name"
                            />
                        </div>

                        <div>
                            <Label htmlFor="brands">Brand(s)</Label>
                            <Input
                                id="brands"
                                name="brands"
                                value={formData.brands}
                                onChange={handleInputChange}
                                placeholder="e.g., Toyota, Honda (comma-separated)"
                            />
                        </div>

                        <div>
                            <Label htmlFor="email">Lead Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="Enter email address"
                            />
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="col-span-2 space-y-2">
                                <Label htmlFor="feedUrl">Inventory Feed URL</Label>
                                <Input
                                    id="feedUrl"
                                    name="feedUrl"
                                    type="url"
                                    value={formData.feedUrl}
                                    onChange={handleInputChange}
                                    placeholder="https://example.com/feed.xml"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="crawlTime">Crawl Time</Label>
                                <Input
                                    id="crawlTime"
                                    name="crawlTime"
                                    type="time"
                                    value={formData.crawlTime}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="desktopPos">Desktop Position (%)</Label>
                                <Input
                                    id="desktopPos"
                                    name="desktopPos"
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={formData.desktopPos}
                                    onChange={handleInputChange}
                                    placeholder="0-100"
                                />
                            </div>

                            <div>
                                <Label htmlFor="mobilePos">Mobile Position (%)</Label>
                                <Input
                                    id="mobilePos"
                                    name="mobilePos"
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={formData.mobilePos}
                                    onChange={handleInputChange}
                                    placeholder="0-100"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <DialogFooter className="gap-2 sm:gap-0">
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={isUpdating}
                    >
                        Cancel
                    </Button>
                    <Button onClick={handleUpdate} disabled={isUpdating}>
                        {isUpdating ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Updating...
                            </>
                        ) : (
                            "Update"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}