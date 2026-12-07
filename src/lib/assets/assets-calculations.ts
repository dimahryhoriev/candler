import { AssetKlines } from "../api/fetch-klines";
import { Change, ChangeBounds, scaleChangeToPoint } from "../math/change";
import { Point } from "../math/point";

export type AssetChanges = {
    symbol: string;
    changes: {
        openTime: number;
        closeTime: number;
        change: number;
    }[];
};

export type AssetChangePoint = {
    position: Point;
    changeValues: Change;
}

export type AssetChangePoints = {
    symbol: string;
    points: AssetChangePoint[];
};

export type AssetArea = Record<string, number>;

export function calculateAssetsChanges(
    assetKlines: AssetKlines[],
): AssetChanges[] {
    return assetKlines.map(
        (asset) => {
            const length = asset.klines.length;
            const openPrice = asset.klines[0]?.openPrice;
            if (!openPrice) return {
                symbol: asset.symbol,
                changes: [],
            };

            return {
                symbol: asset.symbol,
                changes:
                    asset.klines.map(
                        (k, index) => ({
                            openTime: k.openTime,
                            closeTime: index === length - 1
                                ? k.openTime
                                : k.closeTime + 1,
                            change: index === 0
                                ? 0
                                : (
                                    ((k.closePrice - openPrice) / openPrice)
                                    *
                                    100
                                )
                        })
                    )
            };
        },
    );
};

interface CalculateAverageTradeSizeProps {
    quoteVolume: number;
    tradesCount: number;
}

export function calculateAverageTradeSize({
    quoteVolume,
    tradesCount,
}: CalculateAverageTradeSizeProps) {
    if (
        tradesCount <= 0
        ||
        quoteVolume <= 0
        ||
        isNaN(tradesCount)
        ||
        isNaN(quoteVolume)
    ) {
        return 0;
    };

    return (
        quoteVolume / tradesCount
    );
}

export function scaleAssetsChangesToPoints(
    assetsChanges: AssetChanges[],
    changeBounds: ChangeBounds,
): AssetChangePoints[] {
    const areas = scaleAssetsChangesToArea(
        assetsChanges,
        changeBounds,
    );

    return (
        assetsChanges
            .sort((a, b) => {
                const maxA = areas[a.symbol];
                const maxB = areas[b.symbol];
                return maxB - maxA;
            })
            .map((asset) => {
                const points = asset.changes.map((c, index) => {
                    const position = scaleChangeToPoint({
                        changeBounds,
                        currChange: c.change,
                        currTime: index === 0
                            ? c.openTime
                            : c.closeTime,
                    });

                    return {
                        position,
                        changeValues: c,
                    }
                });

                return {
                    symbol: asset.symbol,
                    points,
                };
            })
    );
};

export function scaleAssetsChangesToArea(
    assetsChanges: AssetChanges[],
    changeBounds: ChangeBounds,
): AssetArea {
    const min = changeBounds.change.min;

    return (
        Object.fromEntries(
            assetsChanges.map(
                (asset) => {
                    const area = asset.changes.reduce(
                        (acc, curr) => acc + (curr.change - min),
                        0,
                    );

                    return [
                        asset.symbol,
                        area,
                    ];
                },
            )
        )
    );
};
