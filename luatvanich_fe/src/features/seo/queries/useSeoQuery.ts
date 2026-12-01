import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { SeoState } from "@/constants";
import { seoService } from "../services/seo.service";

export const SEO_QUERY_KEYS = {
  all: ["seo"] as const,
  admin: () => ["seo", "admin"] as const,
  public: () => ["seo", "public"] as const,
};

export function useAdminSeoQuery() {
  return useQuery<SeoState>({
    queryKey: SEO_QUERY_KEYS.admin(),
    queryFn: () => seoService.getAdminSeo(),
    staleTime: 60 * 1000,
  });
}

export function useBatchUpdateSeoMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (state: SeoState) => seoService.batchUpdateSeo(state),
    onSuccess: (updated) => {
      queryClient.setQueryData(SEO_QUERY_KEYS.admin(), updated);
      queryClient.invalidateQueries({ queryKey: SEO_QUERY_KEYS.all });
      toast.success("Đã lưu cấu hình SEO thành công!");
    },
    onError: (err: any) => {
      toast.error(err?.message || "Không thể lưu cấu hình SEO.");
    },
  });
}
