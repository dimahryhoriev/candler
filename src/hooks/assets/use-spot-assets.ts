import { sortAssets } from "@/lib/assets/assets-sorting";
import { useSpotTickersStore } from "@/store/use-spot-tickers-store";
import { useEffect, useMemo } from "react";
import { UseAssetsParams } from "./types";

export function useSpotAssets({
    limit = 5,
    sortOption = 'volume',
    sortOrder = 'desc',
    timeframeKey = '1D',
    categoryOptions = {
        stables: false,
        majors: true,
        altcoins: true,
    },
}: UseAssetsParams) {
    const isInitialized = useSpotTickersStore(s => s.isInitialized);
    const initTickers = useSpotTickersStore(s => s.init);
    const isConnected = useSpotTickersStore(s => s.isConnected);
    const disconnect = useSpotTickersStore(s => s.disconnect);
    const tickers = useSpotTickersStore(s => s.tickers);

    useEffect(() => {
        if (!isInitialized) initTickers();
    }, [
        isInitialized,
        initTickers,
    ]);

    const assets = useMemo(() => {
        const tickersList = Object.values(tickers);

        if (tickersList.length === 0) {
            return Array.from(
                {
                    length: limit,
                },
                () => undefined,
            );
        };

        return sortAssets({
            assets: tickersList,
            sortOption,
            sortOrder,
            timeframeKey,
            categoryOptions,
            limit,
        });
    }, [
        tickers,
        sortOption,
        sortOrder,
        timeframeKey,
        categoryOptions,
        limit,
    ]);

    return {
        assets,
        isConnected,
        disconnect,
    };
};
