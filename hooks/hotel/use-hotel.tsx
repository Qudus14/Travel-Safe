"use client";

import { useState, useCallback } from "react";
import { hotelService, Hotel } from "@/data/hotelService";

export function useHotel() {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getAvailableHotel = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      console.log("useHotel: getAvailableHotel called");
      const res = await hotelService.getHotels();
      setHotels(res ?? []);
      return res;
    } catch (e: any) {
      const message = e?.message || "Failed to load hotels";
      setError(message);
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return { hotels, loading, error, getAvailableHotel };
}
