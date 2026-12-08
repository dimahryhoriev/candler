import { SpotAsset } from "@/store/use-spot-tickers-store";
import { KeyedChangePoints } from "../math/change";
import { AssetCategory, AssetsCategoryOptions, getAssetCategory } from "./assets-categories";

export function filterAssetsByPair(
    assets: SpotAsset[],
    quoteAsset: string = 'USDT',
) {
    if (!Array.isArray(assets)) return [];

    return (
        assets.filter((a) => (
            !!a
            &&
            a.s.endsWith(quoteAsset)
            &&
            !a.s.includes('UP')
            &&
            !a.s.includes('DOWN')
        ))
    );
};

export function filterAssetsByCategory(
    assets: SpotAsset[],
    type: AssetsCategoryOptions,
) {
    if (!Array.isArray(assets)) return [];

    return (
        assets.filter((a) => {
            const assetCategory: AssetCategory = getAssetCategory(a.s);

            if (
                type.stables === false
                &&
                assetCategory === 'stables'
            ) return false;

            if (
                type.majors === false
                &&
                assetCategory === 'majors'
            ) return false;

            if (
                type.altcoins === false
                &&
                assetCategory === 'altcoins'
            ) return false;

            return true;
        })
    );
};

export function getOldestAsset(
    assetsChangePoints: KeyedChangePoints[],
) {
    return assetsChangePoints.reduce(
        (acc, curr) => {
            const oldestTime = acc?.points[0]?.changeValues.openTime ?? Infinity;
            const currTime = curr?.points[0]?.changeValues.openTime ?? Infinity;
            return currTime < oldestTime ? curr : acc;
        },
        assetsChangePoints[0]
    );
};
