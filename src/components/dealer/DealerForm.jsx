import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Checkbox } from "../../components/ui/checkbox";
import { FormField } from "../../components/common/FormField";
import { BrandTag } from "../../components/common/BrandTag";
import { Plus } from "lucide-react";
import { dealerSchema } from "../../validations/dealerSchema";
import { Loader2 } from "lucide-react";

const DAYS_OF_WEEK = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const initialFormState = {
  name: "",
  email: "",
  brands: [],
  inventoryFeedUrl: "",
  feedCrawlTime: "06:00",
  websiteUrl: "",
  desktopHorizontalPosition: 50,
  mobileHorizontalPosition: 50,
  adfLeadEmail: "",
  daysOfOperation: [],
};

export function DealerForm({ onSubmit, isLoading }) {
  const [formData, setFormData] = useState(initialFormState);
  const [newBrand, setNewBrand] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field) => (e) => {
    const value =
      e.target.type === "number" ? Number(e.target.value) : e.target.value;

    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleAddBrand = () => {
    if (newBrand.trim() && !formData.brands.includes(newBrand.trim())) {
      const updatedBrands = [...formData.brands, newBrand.trim()];

      setFormData((prev) => ({
        ...prev,
        brands: updatedBrands,
      }));
      setNewBrand("");

      // Clear error if brands exist
      if (updatedBrands.length > 0 && errors.brands) {
        setErrors((prev) => {
          const updated = { ...prev };
          delete updated.brands;
          return updated;
        });
      }
    }
  };

  const handleRemoveBrand = (brand) => {
    setFormData((prev) => ({
      ...prev,
      brands: prev.brands.filter((b) => b !== brand),
    }));
  };

  const handleDayToggle = (day) => {
    setFormData((prev) => {
      const isRemoving = prev.daysOfOperation.includes(day);
      const updatedDays = isRemoving
        ? prev.daysOfOperation.filter((d) => d !== day)
        : [...prev.daysOfOperation, day];

      // Clear error if at least one day is selected
      if (updatedDays.length > 0 && errors.daysOfOperation) {
        setErrors((prevErr) => {
          const updatedErr = { ...prevErr };
          delete updatedErr.daysOfOperation;
          return updatedErr;
        });
      }

      return { ...prev, daysOfOperation: updatedDays };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      await dealerSchema.validate(formData, { abortEarly: false });

      const payload = {
        name: formData.name,
        email: formData.email,
        adf_lead_email: formData.adfLeadEmail,
        website_url: formData.websiteUrl,
        logo_url: "",
        inventory_feed_url: formData.inventoryFeedUrl,
        crawl_time: formData.feedCrawlTime,
        desktop_position_percent: Number(formData.desktopHorizontalPosition),
        mobile_position_percent: Number(formData.mobileHorizontalPosition),
        brands: formData.brands,
        days_of_sales_operation: formData.daysOfOperation,
      };

      await onSubmit(payload);
    } catch (err) {
      if (err.name === "ValidationError") {
        const formErrors = {};
        err.inner.forEach((e) => {
          formErrors[e.path] = e.message;
        });
        setErrors(formErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl mx-auto">
      <FormField
        label="Dealer Name"
        id="dealerName"
        placeholder="Enter dealer name"
        value={formData.name}
        onChange={handleChange("name")}
        error={errors.name}
      />

      <FormField
        label="Dealer Email"
        id="dealerEmail"
        type="email"
        placeholder="Enter dealer email"
        value={formData.email}
        onChange={handleChange("email")}
        error={errors.email}
      />

      {/* BRANDS */}
      <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-4">
        <Label className="form-label text-left md:text-right pt-2">
          New Brand(s)
        </Label>

        <div className="flex-1 space-y-3">
          <div className="flex gap-2">
            <Input
              value={newBrand}
              onChange={(e) => setNewBrand(e.target.value)}
              placeholder="Enter brand name..."
              className={`form-input flex-1 ${errors.brands ? "border-destructive" : ""
                }`}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddBrand();
                }
              }}
            />
            <Button
              type="button"
              onClick={handleAddBrand}
              className="btn-primary"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {formData.brands.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.brands.map((brand) => (
                <BrandTag
                  key={brand}
                  brand={brand}
                  onRemove={handleRemoveBrand}
                />
              ))}
            </div>
          )}

          {errors.brands && (
            <p className="text-sm text-destructive">{errors.brands}</p>
          )}
        </div>
      </div>

      <FormField
        label="Inventory Feed URL"
        placeholder="Enter valid url"
        id="inventoryFeedUrl"
        type="url"
        value={formData.inventoryFeedUrl}
        onChange={handleChange("inventoryFeedUrl")}
        error={errors.inventoryFeedUrl}
      />

      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
        <Label className="form-label text-left md:text-right">
          Feed Crawl Time
        </Label>
        <Input
          type="time"
          value={formData.feedCrawlTime}
          onChange={handleChange("feedCrawlTime")}
          className={`form-input w-48 ${errors.feedCrawlTime ? "border-destructive" : ""
            }`}
        />
      </div>

      <FormField
        label="Website URL"
        placeholder="Enter valid url"
        id="websiteUrl"
        type="url"
        value={formData.websiteUrl}
        onChange={handleChange("websiteUrl")}
        error={errors.websiteUrl}
      />

      <FormField
        label="Desktop Horizontal Position"
        id="desktopPosition"
        type="number"
        value={formData.desktopHorizontalPosition}
        onChange={handleChange("desktopHorizontalPosition")}
        suffix="%"
        error={errors.desktopHorizontalPosition}
      />

      <FormField
        label="Mobile Horizontal Position"
        id="mobilePosition"
        type="number"
        value={formData.mobileHorizontalPosition}
        onChange={handleChange("mobileHorizontalPosition")}
        suffix="%"
        error={errors.mobileHorizontalPosition}
      />

      <FormField
        placeholder="Enter lead email"
        label="ADF Lead Email Address"
        id="adfEmail"
        type="email"
        value={formData.adfLeadEmail}
        onChange={handleChange("adfLeadEmail")}
        error={errors.adfLeadEmail}
      />

      {/* DAYS */}
      <div className="flex flex-col gap-3">
        <Label className="font-semibold text-foreground">
          Days Of Sales Operation
        </Label>

        <div className="bg-muted/30 p-4 rounded-lg border border-border/50">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-4 sm:gap-6">
            {DAYS_OF_WEEK.map((day) => (
              <label
                key={day}
                className="flex items-center gap-2 cursor-pointer group"
              >
                <Checkbox
                  checked={formData.daysOfOperation.includes(day)}
                  onCheckedChange={() => handleDayToggle(day)}
                  className="data-[state=checked]:bg-primary"
                />
                <span className="text-sm font-medium group-hover:text-primary transition-colors">{day}</span>
              </label>
            ))}
          </div>

          {errors.daysOfOperation && (
            <p className="mt-2 text-sm text-destructive font-medium">
              {errors.daysOfOperation}
            </p>
          )}
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <Button
          type="submit"
          disabled={isSubmitting || isLoading}
          className="btn-primary min-w-[120px] flex items-center gap-2"
        >
          {(isSubmitting || isLoading) && (
            <Loader2 className="h-4 w-4 animate-spin" />
          )}
          {isSubmitting || isLoading ? "Saving..." : "Save"}
        </Button>

      </div>
    </form>
  );
}
