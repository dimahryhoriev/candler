import { KlineItem } from "../api/fetch-klines";
import { Change, KeyedChanges } from "../math/change";

export interface KeyedKlines {
    key: string;
    klines: KlineItem[];
};

export function calculateKlinesChanges(
    keyedKlines: KeyedKlines[],
): KeyedChanges[] {
    return keyedKlines.map(
        (item) => {
            const length = item.klines.length;
            const key = item.key;
            const openPrice = item.klines[0]?.openPrice;

            if (!openPrice) return {
                key,
                changes: [],
            };

            return {
                key,
                changes:
                    item.klines.map(
                        (k, index) => ({
                            openTime: k.openTime,
                            closeTime: index === length - 1
                                ? k.openTime
                                : k.closeTime + 1,
                            value: index === 0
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

export function calculateKlinesAggregatedCVD(
    assetsKlines: KeyedKlines[],
): Change[] {
    if (
        !assetsKlines.length
        ||
        !assetsKlines[0].klines.length
    ) {
        return [];
    };

    const klinesCount = assetsKlines[0].klines.length;
    const result: Change[] = [];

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
