import { useState, useCallback, useEffect } from "react";
import { dealerService } from "../services/dealerService";
import { useToast } from "./useToast.jsx";

export function useErrorCount() {
  const [count, setCount] = useState(0);
  const [isLoadingCount, setIsLoadingCount] = useState(false);
  const [conversationLogs, setConversationLogs] = useState(null);
  const [isLoadingLogs, setIsLoadingLogs] = useState(false);

  const { toast } = useToast();

  useEffect(() => {
    const fetchErrorCount = async () => {
      setIsLoadingCount(true);
      try {
        const response = await dealerService.getErrorLogs(1, 1);
        setCount(response?.totalRecords ?? 0);
      } catch (err) {
        console.warn("Error count API not available");
        setCount(0);
      } finally {
        setIsLoadingCount(false);
      }
    };

    fetchErrorCount();
  }, []);

  const fetchConversationLogs = useCallback(
    async (dealerId, page = 1, limit = 10) => {
      setIsLoadingLogs(true);
      try {
        const data = await dealerService.getConversationLogs(
          dealerId,
          page,
          limit
        );
        setConversationLogs(data);
      } catch (err) {
        const errorMessage =
          err?.message || "Failed to fetch conversation logs";

        toast({
          title: "Error loading logs",
          description: errorMessage,
          variant: "destructive",
        });

        setConversationLogs(null);
      } finally {
        setIsLoadingLogs(false);
      }
    },
    [toast]
  );

  return {
    count,
    isLoadingCount,
    conversationLogs,
    fetchConversationLogs,
    isLoadingLogs,
  };
}
