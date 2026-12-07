import { CanvasRect } from "@/hooks/use-canvas-rect";
import { AssetChangePoints } from "@/lib/assets/assets-calculations";
import { getOldestAsset } from "@/lib/assets/assets-filters";
import { getTimeframeTicks, TimeframeKey, TimeframesCanvasMap } from "@/lib/charts/timeframes";
import { useLayoutEffect, useMemo, useRef } from "react";

type TimeframeTicksParams = {
    assetsChangePoints: AssetChangePoints[];
    timeframeKey: TimeframeKey;
    canvasRect?: CanvasRect;
    isLoading: boolean;
    timeframesCanvasMap: TimeframesCanvasMap;
};

export function TimeframeTicks({
    assetsChangePoints,
    timeframeKey,
    canvasRect,
    isLoading,
    timeframesCanvasMap,
}: TimeframeTicksParams) {
    const timeframeTicksRef = useRef<(HTMLSpanElement | null)[]>([]);
    const oldestAsset = getOldestAsset(assetsChangePoints);

    const timeframeOpenTime = !isLoading
        ? oldestAsset.points[0].changeValues.openTime
        : 0

    const timeframeCloseTime = !isLoading
        ? oldestAsset.points[oldestAsset.points.length - 1].changeValues.openTime
        : 0

    const timeframeTicks = useMemo(() => {
        if (isLoading || !canvasRect) return [];

        return getTimeframeTicks({
            oldestAsset,
            timeframeKey,
            timeRange: {
                openTime: timeframeOpenTime,
                closeTime: timeframeCloseTime,
            },
            canvasRect,
            timeframesCanvasMap,
        })
    }, [
        canvasRect,
        isLoading,
        timeframeCloseTime,
        timeframeOpenTime,
        timeframeKey,
        oldestAsset,
        timeframesCanvasMap,
    ]);

    useLayoutEffect(() => {
        if (!canvasRect) return;

        timeframeTicksRef.current.forEach(
            (el, index) => {
                if (!el) return;

                const tick = timeframeTicks[index];
                if (!tick) return;

                const textWidth = el.getBoundingClientRect().width;
                const halfWidth = textWidth / 2;

                const isVisible = (
                    (tick.x - halfWidth >= 0)
                    &&
                    (tick.x + halfWidth <= canvasRect.width)
                );

                el.style.visibility = isVisible ? 'visible' : 'hidden';
            }
        )
    }, [timeframeTicks, canvasRect]);

    return (
        <div
            className="
                    relative flex justify-between items-center h-4
                    overflow-hidden text-xs font-bold
                "
            style={ {
                width: canvasRect?.width ?? 0
            } }
        >
            {
                !isLoading && canvasRect
                    ? (
                        timeframeTicks.map(
                            (tick, index) => (
                                <span
                                    className="absolute -translate-x-1/2 whitespace-nowrap"
                                    key={ `${index}` }
                                    ref={ (el) => { timeframeTicksRef.current[index] = el } }
                                    style={ { left: `${tick.x}px` } }
                                >
                                    {
                                        tick.label
                                    }
                                </span>
                            )
                        )
                    )
                    : Array.from(
                        {
                            length: 3
                        },
                        (_, index) => (
                            <span
                                key={ `${index}` }
                            >
                                --
                            </span>
                        )
                    )
            }
        </div>
    );
};
