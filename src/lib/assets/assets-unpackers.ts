import { SpotAsset } from "@/store/use-spot-tickers-store";
import { AssetPoints } from "./assets-calculations";

export function getAssetsSymbols(
    assets: (SpotAsset | undefined)[],
) {
    return (
        assets
            ?.map((a) => a?.s)
            .filter(
                (s): s is string => Boolean(s)
            )
        ??
        []
    );
};

export function getLastAssetsPoints(
    assetsPoints: AssetPoints[],
) {
    return assetsPoints.map((ap) => ({
        symbol: ap.symbol,
        point: ap.points[ap.points.length - 1],
    }));
};
