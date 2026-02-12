import * as yup from "yup";

export const dealerSchema = yup.object({
    name: yup.string().required("Dealer name is required"),

    email: yup
        .string()
        .email("Invalid email address")
        .required("Email is required"),

    adfLeadEmail: yup
        .string()
        .email("Invalid ADF email")
        .required("ADF Lead Email is required"),

    websiteUrl: yup
        .string()
        .url("Invalid website URL")
        .required("Website URL is required"),

    inventoryFeedUrl: yup
        .string()
        .required("Inventory Feed URL is required"),

    feedCrawlTime: yup.string().required("Crawl time is required"),

    desktopHorizontalPosition: yup
        .number()
        .min(0, "Must be between 0 and 100")
        .max(100, "Must be between 0 and 100"),

    mobileHorizontalPosition: yup
        .number()
        .min(0, "Must be between 0 and 100")
        .max(100, "Must be between 0 and 100"),

    brands: yup
        .array()
        .min(1, "At least one brand is required"),

    daysOfOperation: yup
        .array()
        .min(1, "Select at least one working day"),
});
