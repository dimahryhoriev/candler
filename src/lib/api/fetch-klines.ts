import { ApiSchemas } from "@/api";
import { KeyedKlines } from "../klines/klines-calculations";

const REST_BASE_URL =
    process.env.NEXT_PUBLIC_BINANCE_SPOT_REST_URL
    ??
    'https://api.binance.com/api/v3'

const KLINES_REST_URL = `${REST_BASE_URL}/klines`;

export type IntervalKey =
    | '1m' | '3m' | '5m'
    | '15m' | '30m' | '1h'
    | '2h' | '4h' | '6h'
    | '8h' | '12h' | '1d'
    | '3d' | '1w' | '1M'

export type KlineItem = {
    openTime: number;
    closeTime: number;
    openPrice: number;
    closePrice: number;
    totalVolume: number;
    takerBuyVolume: number;
}

export type AssetKlines = {
    symbol: string;
    klines: KlineItem[];
};

type UseKlinesParams = {
    symbols: string[];
    interval: IntervalKey;
    limit: number;
};

export async function fetchKlines({
    symbols,
    interval,
    limit,
}: UseKlinesParams): Promise<KeyedKlines[]> {
    const responses = await Promise.allSettled(
        symbols.map(
            async (symbol): Promise<KeyedKlines> => {
                const payload = new URLSearchParams({
                    symbol,
                    interval,
                    limit: String(limit),
                });
                const url = `${KLINES_REST_URL}?${payload}`;
                const res = await fetch(url);

                if (!res.ok) {
                    throw new Error(`Failed to fetch klines for ${symbol}: ${res.statusText}`);
                };

                const rawKlines: ApiSchemas['RestSpotKlinesResponse'][] = await res.json();
                const klines = rawKlines.map(
                    (kline) => ({
                        openTime: Number(kline[0]),
                        closeTime: Number(kline[6]),
                        openPrice: Number(kline[1]),
                        closePrice: Number(kline[4]),
                        totalVolume: Number(kline[7]),
                        takerBuyVolume: Number(kline[10]),
                    }),
                );

                return {
                    key: symbol,
                    klines,
                };
            },
        ),
    );

    return (
        responses
            .filter(
                (r): r is PromiseFulfilledResult<KeyedKlines> => (
                    r.status === 'fulfilled'
                )
            )
            .map(
                r => r.value
            )
    );
};
