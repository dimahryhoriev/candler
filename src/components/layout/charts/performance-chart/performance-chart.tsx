'use client'

import { useSpotAssets } from "@/hooks/assets/use-spot-assets";
import { fetchKlines } from "@/lib/api/fetch-klines";
import { AssetCategory } from "@/lib/assets/assets-categories";
import { getAssetsSymbols } from "@/lib/assets/assets-unpackers";
import { ColorsMap, createColorsMap } from "@/lib/charts/colors";
import { TimeframeKey, timeframesCanvasMap } from "@/lib/charts/timeframes";
import { formatSymbol } from "@/lib/format";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { ChartAssetsBadges } from "../shared/chart-assets-badges";
import { LinearChartLayout } from "../shared/linear-chart-layout";
import { PerformanceChartViewport } from "./performance-chart-viewport";

interface PerformanceChartProps {
    assetsCategory: Exclude<AssetCategory, 'stables'>;
};

export function PerformanceChart({
    assetsCategory,
}: PerformanceChartProps) {
    const [timeframeKey, setTimeframeKey] = useState<TimeframeKey>('1M');
    const title = assetsCategory === 'majors'
        ? 'Majors Performance'
        : 'Altcoins Performance'

    const {
        interval,
        limit: timeframesLimit,
    } = timeframesCanvasMap[timeframeKey];

    const assetsLimit = assetsCategory === 'majors' ? 2 : 6;

    const { assets } = useSpotAssets({
        limit: assetsLimit,
        categoryOptions: {
            stables: false,
            majors: assetsCategory === 'majors',
            altcoins: assetsCategory === 'altcoins',
        },
    });

    const symbols = useMemo(() => getAssetsSymbols(assets), [assets]);

    const colorsMap: ColorsMap = useMemo(() => {
        return createColorsMap(
            symbols,
            [
                '--chart-1', '--chart-2', '--chart-3',
                '--chart-4', '--chart-5', '--chart-6',
            ],
        )
    }, [symbols]);

    const {
        data: klines = [],
        isLoading,
    } = useQuery({
        queryKey: ['klines', symbols, interval, timeframesLimit],
        queryFn: () => (
            fetchKlines({
                symbols,
                interval,
                limit: timeframesLimit,
            })
        ),
        enabled: symbols.length > 0,
    });

    return (
        <LinearChartLayout
            timeframeKey={ timeframeKey }
            onTimeframeChange={ setTimeframeKey }
            title={ title }
            viewport={
                <PerformanceChartViewport
                    assetsKlines={ klines }
                    colorsMap={ colorsMap }
                    timeframeKey={ timeframeKey }
                    isLoading={ isLoading }
                />
            }
            legend={
                <ChartAssetsBadges
                    values={ symbols }
                    colorsMap={ colorsMap }
                    formatter={ (symbol) => formatSymbol({
                        symbol, letterCase: 'capitalize',
                    }) }
                    limit={ assetsLimit }
                />
            }
        />
    );
};
