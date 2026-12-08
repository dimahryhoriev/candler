'use client'

import { useSpotAssets } from "@/hooks/assets/use-spot-assets";
import { fetchKlines } from "@/lib/api/fetch-klines";
import { getAssetsSymbols } from "@/lib/assets/assets-unpackers";
import { ColorsMap, createColorsMap } from "@/lib/charts/colors";
import { TimeframeKey, timeframesCanvasMap } from "@/lib/charts/timeframes";
import { capitalizeString } from "@/lib/format";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { ChartAssetsBadges } from "../shared/chart-assets-badges";
import { LinearChartLayout } from "../shared/linear-chart-layout";
import { CvdChartViewport } from "./cvd-chart-viewport";

export function CvdChart() {
    const [timeframeKey, setTimeframeKey] = useState<TimeframeKey>('1M');

    const curvesKeys = ['majors', 'altcoins'];
    const curvesLimit = curvesKeys.length;

    const {
        interval,
        limit: timeframesLimit,
    } = timeframesCanvasMap[timeframeKey];

    const assetsLimit = 32;

    const { assets } = useSpotAssets({
        limit: assetsLimit,
        categoryOptions: {
            stables: false,
            majors: true,
            altcoins: true,
        },
    });

    const symbols = useMemo(() => getAssetsSymbols(assets), [assets]);

    const colorsMap: ColorsMap = createColorsMap(
        curvesKeys,
        ['--chart-1', '--chart-2'],
    );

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
            title="Aggregated Market CVD"
            timeframeKey={ timeframeKey }
            onTimeframeChange={ setTimeframeKey }
            viewport={
                <CvdChartViewport
                    keyedKlines={ klines }
                    colorsMap={ colorsMap }
                    timeframeKey={ timeframeKey }
                    isLoading={ isLoading }
                />
            }
            legend={
                <ChartAssetsBadges
                    values={ curvesKeys }
                    colorsMap={ colorsMap }
                    formatter={ (value) => capitalizeString(value) }
                    limit={ curvesLimit }
                />
            }
        />
    )
};
