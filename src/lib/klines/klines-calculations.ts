import { AssetKlines } from "../api/fetch-klines";

interface KlineCVDPoint {
    value: number;
    openTime: number;
    closeTime: number;
};

export function calculateKlinesAggregatedCVD(
    assetsKlines: AssetKlines[],
): KlineCVDPoint[] {
    if (
        !assetsKlines.length
        ||
        !assetsKlines[0].klines.length
    ) {
        return [];
    };

    const klinesCount = assetsKlines[0].klines.length;
    const result: KlineCVDPoint[] = [];

    for (let i = 0; i < klinesCount; i++) {
        const prevValue = i === 0 ? 0 : result[i - 1].value;
        let stepDelta = 0;

        for (const asset of assetsKlines) {
            const kline = asset.klines[i];
            if (!kline) continue;

            const takerBuyVolume = kline.takerBuyVolume;
            const takerSellVolume = kline.totalVolume - takerBuyVolume;

            const delta = kline.takerBuyVolume - takerSellVolume;
            stepDelta += delta;
        };

        const baseKline = assetsKlines[0].klines[i];

        result.push({
            value: prevValue + stepDelta,
            openTime: baseKline.openTime,
            closeTime: baseKline.closeTime,
        });
    };

    return result;
};
