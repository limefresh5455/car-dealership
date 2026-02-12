import { apiService } from "./apiService";

class DealerService {
  async getDealers() {
    try {
      const response = await apiService.get("dealerships/get_all_dealer");

      if (!response || (Array.isArray(response) && response.length === 0)) {
        return [];
      }

      const dealers = Array.isArray(response) ? response : [response];

      const mappedDealers = dealers.map((dealer) => ({
        id: dealer.id ?? dealer._id ?? `dealer-${Math.random()}`,
        name: dealer.name || dealer.dealer_name || "Unknown Dealer",
        brands: dealer.brands || [],
        isActive: dealer.is_active ?? dealer.active ?? true,
        stats: {
          chatSessions:
            dealer.stats?.chat_sessions ?? dealer.chat_sessions ?? 0,
          vdpsClicked:
            dealer.stats?.vdps_clicked ?? dealer.vdp_clicks ?? 0,
          chatTime:
            dealer.stats?.chat_time_hours ?? dealer.chat_time_hours ?? 0,
          testDrives:
            dealer.stats?.test_drives ?? dealer.total_test_drive ?? 0,
        },
      }));

      return mappedDealers.sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
      );
    } catch (error) {
      console.error("Dealer Service Error:", error);
      throw error;
    }
  }

  async searchDealersAPI({ name, brand }) {
    try {
      const params = new URLSearchParams();

      if (name) params.append("name", name);
      if (brand) params.append("brand", brand);

      const response = await apiService.get(
        `dealerships/search?${params.toString()}`
      );

      if (!response || (Array.isArray(response) && response.length === 0)) {
        return [];
      }

      const dealers = Array.isArray(response) ? response : [response];

      const mappedDealers = dealers.map((dealer) => ({
        id: dealer.id ?? dealer._id ?? `dealer-${Math.random()}`,
        name: dealer.name || dealer.dealer_name || "Unknown Dealer",
        brands: dealer.brands || [],
        isActive: dealer.is_active ?? dealer.active ?? true,
        stats: {
          chatSessions:
            dealer.stats?.chat_sessions ?? dealer.chat_sessions ?? 0,
          vdpsClicked:
            dealer.stats?.vdps_clicked ?? dealer.vdps_clicked ?? 0,
          chatTime:
            dealer.stats?.chat_time ?? dealer.chat_time ?? "0 min",
          testDrives:
            dealer.stats?.test_drives ?? dealer.test_drives ?? 0,
        },
      }));

      // Sort alphabetically by dealer name
      return mappedDealers.sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
      );
    } catch (error) {
      console.error("Search API Error:", error);
      throw error;
    }
  }

  async searchDealers(query) {
    try {
      const allDealers = await this.getDealers();

      if (!query || query.trim() === "") {
        return allDealers;
      }

      const searchTerm = query.toLowerCase();
      return allDealers.filter((dealer) =>
        dealer.name.toLowerCase().includes(searchTerm)
      );
    } catch (error) {
      console.error("Search Error:", error);
      throw error;
    }
  }

  async createDealer(payload) {
    try {
      const response = await apiService.post(
        "dealerships/create_dealer",
        payload
      );

      return response;
    } catch (error) {
      console.error("Create Dealer Error:", error);
      throw error;
    }
  }

  async getDealerById(id) {
    try {
      const response = await apiService.get(`dealerships/get_dealer_detail/${id}`);

      // Fallback logic for data mapping
      return {
        id: response?.id ?? 0,
        name: response?.name || "N/A",
        email: response?.email || "N/A",
        brands: response?.brands || [],
        isActive: response?.is_active ?? false,
        websiteUrl: response?.website_url || "N/A",
        inventoryUrl: response?.inventory_feed_url || "N/A",
        desktopPos: response?.desktop_position_percent ?? 0,
        mobilePos: response?.mobile_position_percent ?? 0,
        crawlTime: response?.crawl_time || "N/A",
        chatBotUrl: response?.chat_bot_url || null,
      };
    } catch (error) {
      console.error("Fetch Dealer Detail Error:", error);
      // Return a safe object so UI doesn't crash
      return { name: "N/A", brands: [], isActive: false, desktopPos: 0, mobilePos: 0, chatBotUrl: null };
    }
  }

  async updateDealer(id, payload) {
    try {
      const response = await apiService.put(
        `dealerships/update_dealer/${id}`,
        payload
      );
      return response;
    } catch (error) {
      console.error("Update Dealer Error:", error);
      throw error;
    }
  }

  async deleteDealer(id) {
    try {
      const response = await apiService.delete(`dealerships/delate_dealer/${id}`);
      return response;
    } catch (error) {
      console.error("Delete Dealer Error:", error);
      throw error;
    }
  }

  async deactivateDealer(id) {
    try {
      const response = await apiService.put(`dealerships/${id}/deactivate`, {});
      return response;
    } catch (error) {
      console.error("Deactivate Dealer Error:", error);
      throw error;
    }
  }

  async activateDealer(id) {
    try {
      const response = await apiService.put(`dealerships/${id}/activate`, {});
      return response;
    } catch (error) {
      console.error("Activate Dealer Error:", error);
      throw error;
    }
  }

  async getConversationLogs(dealerId, page = 1, limit = 10) {
    try {
      const response = await apiService.get(
        `dealerships/${dealerId}/chat_logs?page=${page}&limit=${limit}`
      );
      return {
        page: response?.page ?? 1,
        limit: response?.limit ?? limit,
        total_records: response?.total_records ?? 0,
        total_pages: response?.total_pages ?? 1,
        data: response?.data ?? [],
      };
    } catch (error) {
      console.error("Fetch Conversation Logs Error:", error);
      throw error;
    }
  }

  async getErrorLogs(page = 1, pageSize = 10) {
    try {
      const response = await apiService.get(
        `dealerships/error-logs?page=${page}&page_size=${pageSize}`
      );
      return {
        page: response?.page ?? 1,
        pageSize: response?.page_size ?? pageSize,
        totalRecords: response?.total_records ?? 0,
        totalPages: response?.total_pages ?? 1,
        data: response?.data ?? [],
      };
    } catch (error) {
      console.error("Fetch Error Logs Error:", error);
      throw error;
    }
  }
}

export const dealerService = new DealerService();
