import { API_BASE_URL, ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import { BannerData } from "@/types/banner";

export const bannerService = {
  getBannersByPosition: async (positionCode: string): Promise<BannerData | null> => {
    try {
      const url = `${API_BASE_URL}${ENDPOINTS.PUBLIC.BANNERS}?positionCode=${positionCode}`;
      const res = await fetch(url, {
        cache: 'no-store'
      });
      
      if (!res.ok) return null;
      const json: ApiResponse<BannerData> = await res.json();
      return json.data;
    } catch (error) {
      console.error(`Fetch banner error for ${positionCode}:`, error);
      return null;
    }
  },
};
