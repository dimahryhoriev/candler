import { FuturesAsset } from "@/store/use-futures-tickers-store";
import { SpotAsset } from "@/store/use-spot-tickers-store";
import { AssetsTimeframesChanges, useTimeframesChangesStore } from "@/store/use-timeframes-changes-store";
import { TimeframeKey } from "../charts/timeframes";
import { calculateAverageTradeSize } from "./assets-calculations";
import { AssetsCategoryOptions, categoriesPriority, getAssetCategory } from "./assets-categories";
import { filterAssetsByCategory, filterAssetsByPair } from "./assets-filters";

export type AssetSortOptions =
    'asset' | 'category' | 'rank' | 'volume' |
    'price' | 'change' | 'trades-count' | 'avg-trade-size'

export type SortOrder = 'asc' | 'desc';

type SortAssetsParams = {
    assets: (SpotAsset | FuturesAsset)[];
    limit: number;
    sortOption?: AssetSortOptions;
    sortOrder?: SortOrder;
    categoryOptions?: AssetsCategoryOptions;
    timeframeKey?: TimeframeKey;
};

export function sortAssets({
    assets,
    limit,
    sortOption = 'volume',
    sortOrder = 'desc',
    timeframeKey = '1D',
    categoryOptions = {
        stables: false,
        majors: true,
        altcoins: true,
    },
}: SortAssetsParams) {
    const filteredPairs = filterAssetsByPair(assets);
    const filteredCategories = filterAssetsByCategory(
        filteredPairs,
        categoryOptions,
    );

    const changes: AssetsTimeframesChanges | undefined =
        sortOption === 'change'
            ? useTimeframesChangesStore.getState().changes
            : undefined

    return (
        filteredCategories
            .toSorted((a, b) => {
                if (sortOption === 'category') {
                    const priorityA = categoriesPriority[getAssetCategory(a.s)];
                    const priorityB = categoriesPriority[getAssetCategory(b.s)];
                    const diff = priorityA - priorityB;

                    if (diff !== 0) return sortOrder === 'asc' ? diff : -diff;

                    return Number(b.q) - Number(a.q);
                };

                if (sortOption === 'asset') {
                    return sortOrder === 'asc'
                        ? a.s.localeCompare(b.s)
                        : b.s.localeCompare(a.s)
                };

                const aValue = getAssetSortValue({
                    asset: a,
                    sortOption,
                    timeframeKey,
                    changes,
                });
                const bValue = getAssetSortValue({
                    asset: b,
                    sortOption,
                    timeframeKey,
                    changes,
                });

                return (
                    sortOrder === 'asc'
                        ? aValue - bValue
                        : bValue - aValue
                );
            })
            .slice(0, limit)
    );
};

interface GetAssetSortValueParams {
    asset: SpotAsset | FuturesAsset;
    sortOption: AssetSortOptions;
    timeframeKey?: TimeframeKey;
    changes?: AssetsTimeframesChanges;
};

function getAssetSortValue({
    asset,
    sortOption,
    timeframeKey = '1D',
    changes,
}: GetAssetSortValueParams): number {
    switch (sortOption) {
        case 'rank':
        case 'volume':
            return Number(asset.q)

        case 'price':
            return Number(asset.c)

        case 'change':
            return changes?.[asset.s]?.[timeframeKey] ?? 0;

        case 'trades-count':
            return 'n' in asset ? asset.n : 0

        case 'avg-trade-size':
            return 'n' in asset
                ? calculateAverageTradeSize({
                    quoteVolume: Number(asset.q),
                    tradesCount: asset.n
                })
                : 0

        default:
            return Number(asset.q)
    };
}
