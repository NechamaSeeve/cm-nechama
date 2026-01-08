"use client";
import { useMutation } from "@tanstack/react-query";

type WaitingListData = {
  email: string;
  agreeToTerms: boolean;
  newsletter?: boolean;
};

export const useWaitingListMutation = () => {
  return useMutation({
    mutationFn: async (data: WaitingListData) => {
      const res = await fetch("/api/waitingList", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.message || "Failed to join waiting list");
      }
      return res.json();
    }
  });
};
