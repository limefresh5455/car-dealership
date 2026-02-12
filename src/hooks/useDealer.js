import { useState, useEffect, useCallback } from "react";
import { dealerService } from "../services/dealerService";
import { useToast } from "./useToast.jsx";

export function useDealers() {
  const [dealers, setDealers] = useState([]);
  const [allDealers, setAllDealers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { toast } = useToast();
  const [selectedDealer, setSelectedDealer] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPausing, setIsPausing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchDealers = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await dealerService.getDealers();
      setDealers(data);
      setAllDealers(data);
    } catch (err) {
      const errorMessage = err?.message || "Failed to fetch dealers";
      setError(errorMessage);

      toast({
        title: "Error loading dealers",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const createDealer = async (payload) => {
    try {
      const response = await dealerService.createDealer(payload);
      fetchDealers();
      return response;
    } catch (err) {
      const errorMessage = err?.message || "Failed to create dealer";

      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });

      throw err;
    }
  };

  const updateDealer = async (id, payload) => {
    setIsUpdating(true);
    try {
      await dealerService.updateDealer(id, payload);

      toast({
        title: "Success",
        description: "Store settings updated successfully",
        variant: "success",
      });

      return true;
    } catch (err) {
      const errorMessage = err?.message || "Failed to update store settings";

      toast({
        title: "Update Failed",
        description: errorMessage,
        variant: "destructive",
      });

      return false;
    } finally {
      setIsUpdating(false);
    }
  };

  const searchDealersAPI = async ({ name, brand }) => {
    setIsLoading(true);
    setError(null);

    try {
      //if both empty → reload all
      if (!name && !brand) {
        await fetchDealers();
        return;
      }

      const data = await dealerService.searchDealersAPI({
        name,
        brand,
      });

      setDealers(data);
    } catch (err) {
      const errorMessage = err?.message || "Search failed";
      setError(errorMessage);

      toast({
        title: "Search Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDealerDetail = useCallback(async (id) => {
    setIsLoading(true);
    try {
      const data = await dealerService.getDealerById(id);
      setSelectedDealer(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const pauseDealer = async (id, isActive) => {
    setIsPausing(true);
    try {
      if (isActive) {
        // Currently active, so pause it
        await dealerService.deactivateDealer(id);
        toast({
          title: "Success",
          description: "Store access paused successfully",
          variant: "success",
        });
      } else {
        // Currently paused, so activate it
        await dealerService.activateDealer(id);
        toast({
          title: "Success",
          description: "Store activated successfully",
          variant: "success",
        });
      }
      // Refresh local data to show updated status
      fetchDealerDetail(id);
      return true;
    } catch (err) {
      toast({
        title: "Action Failed",
        description: err?.message || "Could not update store access",
        variant: "destructive",
      });
      return false;
    } finally {
      setIsPausing(false);
    }
  };

  const searchDealers = useCallback(
    (query) => {
      if (!query || query.trim() === "") {
        setDealers(allDealers);
        return;
      }

      const searchTerm = query.toLowerCase().trim();

      // Filter dealers by name and brands
      const filtered = allDealers.filter((dealer) => {
        const dealerName = dealer.name.toLowerCase();

        // Ensure brands is always an array
        const brandsArray = Array.isArray(dealer.brands)
          ? dealer.brands
          : (dealer.brands ? [dealer.brands] : []);
        const dealerBrands = brandsArray.map(b => String(b).toLowerCase());

        // Match if name contains search term OR any brand contains search term
        return dealerName.includes(searchTerm) ||
          dealerBrands.some(brand => brand.includes(searchTerm));
      });

      // Sort results: prioritize matches that start with the search term
      const sorted = filtered.sort((a, b) => {
        const aName = a.name.toLowerCase();
        const bName = b.name.toLowerCase();
        const aStartsWith = aName.startsWith(searchTerm);
        const bStartsWith = bName.startsWith(searchTerm);

        // If one starts with search term and other doesn't, prioritize the one that does
        if (aStartsWith && !bStartsWith) return -1;
        if (!aStartsWith && bStartsWith) return 1;

        // Otherwise maintain alphabetical order
        return aName.localeCompare(bName);
      });

      setDealers(sorted);
    },
    [allDealers]
  );

  const deleteDealer = async (id) => {
    setIsDeleting(true);
    try {
      await dealerService.deleteDealer(id);
      toast({
        title: "Success",
        description: "Dealer deleted successfully",
        variant: "success",
      });
      return true;
    } catch (err) {
      toast({
        title: "Delete Failed",
        description: err?.message || "An error occurred while deleting the dealer",
        variant: "destructive",
      });
      return false;
    } finally {
      setIsDeleting(false);
    }
  };

  useEffect(() => {
    fetchDealers();
  }, []);

  return {
    dealers,
    isLoading,
    error,
    fetchDealers,
    searchDealersAPI,
    searchDealers,
    createDealer,
    updateDealer,
    isUpdating,
    selectedDealer,
    fetchDealerDetail,
    deleteDealer,
    isDeleting,
    pauseDealer,
    isPausing,
  };
}