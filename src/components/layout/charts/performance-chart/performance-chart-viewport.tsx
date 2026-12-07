import { ChartBadge } from "@/components/ui/chart/chart-badge";
import { ChartPointMarker } from "@/components/ui/chart/chart-point-marker";
import { useCanvasRect } from "@/hooks/use-canvas-rect";
import { AssetKlines } from "@/lib/api/fetch-klines";
import { calculateAssetsChanges, scaleAssetsChangesToPoints } from "@/lib/assets/assets-calculations";
import { getLastAssetsPoints } from "@/lib/assets/assets-unpackers";
import { ColorsMap } from "@/lib/charts/colors";
import { buildAssetsCurves } from "@/lib/charts/curves";
import { snapChartCrosshair } from "@/lib/charts/snapping";
import { TimeframeKey, timeframesCanvasMap } from "@/lib/charts/timeframes";
import { formatChange } from "@/lib/format";
import { calculateChangeSteps, getChangeBounds } from "@/lib/math/change";
import { findHighestCanvasPoint } from "@/lib/math/point";
import { ChangeStepsList } from "../../change-steps-list";
import { TimeframeTicks } from "../../timeframe-ticks";
import { CurveArea } from "../linear-chart-elements/curve-area/curve-area";
import { useChartCrosshair } from "./hooks/use-chart-crosshair";
import { PerformanceChartGuideline, PerformanceChartTooltip } from "./performance-chart-crosshair";
import { PerformanceChartStartline } from "./performance-chart-startline";

interface PerformanceChartViewportProps {
    assetsKlines: AssetKlines[];
    colorsMap: ColorsMap;
    timeframeKey: TimeframeKey;
    isLoading: boolean;
};

export function PerformanceChartViewport({
    assetsKlines,
    colorsMap,
    timeframeKey,
    isLoading,
}: PerformanceChartViewportProps) {
    const { canvasRef, canvasRect } = useCanvasRect();

    const hasData = !isLoading && Boolean(assetsKlines?.length);

    const {
        point: crosshairPoint,
        onPointerMove,
        onPointerLeave,
    } = useChartCrosshair();

    const assetsChanges = calculateAssetsChanges(assetsKlines);
    const changesValues = assetsChanges.flatMap(a => a.changes);
    const changeBounds = getChangeBounds(changesValues, canvasRect);

    const assetsChangePoints = scaleAssetsChangesToPoints(
        assetsChanges,
        changeBounds,
    );

    const lastPoints = getLastAssetsPoints(assetsChangePoints);

    const highestPosition = findHighestCanvasPoint(
        lastPoints.map(p => p.point.position)
    );

    const highestLastPoint = highestPosition
        ? lastPoints.find(p => highestPosition.y === p.point.position.y)
        : undefined

    const basePoints = assetsChangePoints[0]?.points;
    const snappedCrosshair = crosshairPoint && basePoints?.length
        ? snapChartCrosshair(assetsChangePoints, crosshairPoint)
        : null

    const curves = (canvasRect && changesValues.length)
        ? buildAssetsCurves({
            assetsChangePoints,
            canvasRect,
        })
        : []

    const changeSteps = calculateChangeSteps({
        limit: 8,
        minChange: changeBounds.change.min,
        maxChange: changeBounds.change.max,
    });

    return (
        <div
            className="
                flex flex-col gap-3 relative
            "
        >
            <div
                className="flex w-full gap-3"
            >
                <div
                    className="relative flex w-full min-h-full"
                    ref={ canvasRef }
                >
                    <svg
                        className="w-full overflow-visible"
                        onPointerMove={ onPointerMove }
                        onPointerLeave={ onPointerLeave }
                    >
                        {
                            hasData
                                ? (
                                    <CurveArea
                                        curves={ curves }
                                        colorsMap={ colorsMap }
                                        cursorPosition={ crosshairPoint }
                                        assetsChangePoints={ assetsChangePoints }
                                    />
                                )
                                : (
                                    <PerformanceChartStartline
                                        canvasRect={ canvasRect }
                                    />
                                )
                        }
                        {
                            snappedCrosshair && canvasRect
                                ? (
                                    <PerformanceChartGuideline
                                        linePositionX={ snappedCrosshair?.positionX }
                                        canvasHeight={ canvasRect.height }
                                        colorsMap={ colorsMap }
                                        anchors={ snappedCrosshair?.anchors }
                                    />
                                )
                                : null
                        }
                        {
                            lastPoints.map((p) => {
                                const color = colorsMap.get(p.symbol);

                                return p.symbol && (
                                    <ChartPointMarker
                                        key={ p.symbol }
                                        position={ p.point.position }
                                        color={
                                            color
                                                ? `var(${color})`
                                                : undefined
                                        }
                                    />
                                );
                            })
                        }
                    </svg>
                    {
                        highestLastPoint && <ChartBadge
                            position={ highestLastPoint.point.position }
                            backgroundColor={ `var(${colorsMap.get(highestLastPoint.symbol)})` }
                            value={ formatChange(
                                Number(highestLastPoint.point.changeValues.change)
                            ) }
                        />
                    }
                </div>
                {
                    <ChangeStepsList
                        changeSteps={ changeSteps }
                        isLoading={ !hasData }
                    />
                }
            </div>
            <TimeframeTicks
                assetsChangePoints={ assetsChangePoints }
                timeframeKey={ timeframeKey }
                canvasRect={ canvasRect }
                isLoading={ !hasData }
                timeframesCanvasMap={ timeframesCanvasMap }
            />
            {
                snappedCrosshair && crosshairPoint
                    ? (
                        <PerformanceChartTooltip
                            anchors={ snappedCrosshair?.anchors }
                            colorsMap={ colorsMap }
                            crosshairPosition={
                                {
                                    x: snappedCrosshair?.positionX,
                                    y: crosshairPoint?.y,
                                }
                            }
                        />
                    )
                    : null
            }
        </div>
    )
};
