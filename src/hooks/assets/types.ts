import { AssetsCategoryOptions } from "@/lib/assets/assets-categories";
import { AssetSortOptions, SortOrder } from "@/lib/assets/assets-sorting";
import { TimeframeKey } from "@/lib/charts/timeframes";

export type UseAssetsParams = {
    limit?: number;
    sortOption?: AssetSortOptions;
    sortOrder?: SortOrder;
    categoryOptions?: AssetsCategoryOptions;
    timeframeKey?: TimeframeKey;
};
