'use client'

import { useSpotAssets } from "@/hooks/assets/use-spot-assets";
import { fetchKlines } from "@/lib/api/fetch-klines";
import { getAssetsSymbols } from "@/lib/assets/assets-unpackers";
import { ColorsMap, createColorsMap } from "@/lib/charts/colors";
import { TimeframeKey, timeframesCanvasMap } from "@/lib/charts/timeframes";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { ChartAssetsBadges } from "../all-chart-elements/chart-assets-badges";
import { LinearChartLayout } from "../linear-chart-elements/linear-chart-layout";
import { PerformanceChartViewport } from "./performance-chart-viewport";

interface PerformanceChartProps {
    assetsType: 'majors' | 'altcoins';
};

export function PerformanceChart({
    assetsType,
}: PerformanceChartProps) {
    const [timeframeKey, setTimeframeKey] = useState<TimeframeKey>('1M');

    const {
        interval,
        limit: timeframesLimit,
    } = timeframesCanvasMap[timeframeKey];

    const assetsLimit = assetsType === 'majors' ? 2 : 6;

    const { assets } = useSpotAssets({
        limit: assetsLimit,
        categoryOptions: {
            stables: false,
            majors: assetsType === 'majors',
            altcoins: assetsType === 'altcoins',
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
            title={
                assetsType === 'majors'
                    ? 'Majors Performance'
                    : 'Altcoins Performance'
            }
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
                    symbols={ symbols }
                    colorsMap={ colorsMap }
                    limit={ assetsLimit }
                />
            }
        />
    );
};
