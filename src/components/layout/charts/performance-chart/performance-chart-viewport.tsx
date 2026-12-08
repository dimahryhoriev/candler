import { ChartBadge } from "@/components/ui/chart/chart-badge";
import { ChartPointMarker } from "@/components/ui/chart/chart-point-marker";
import { useCanvasRect } from "@/hooks/use-canvas-rect";
import { ColorsMap } from "@/lib/charts/colors";
import { buildCurvesFromPoints } from "@/lib/charts/curves";
import { snapChartCrosshair } from "@/lib/charts/snapping";
import { TimeframeKey, timeframesCanvasMap } from "@/lib/charts/timeframes";
import { formatChange, formatSymbol } from "@/lib/format";
import { calculateKlinesChanges, KeyedKlines } from "@/lib/klines/klines-calculations";
import { calculateChangeSteps, Change, ChangeBounds, getChangeBounds, getLastChangePoints, KeyedChanges, scaleKeyedChangesToPoints } from "@/lib/math/change";
import { findHighestCanvasPoint } from "@/lib/math/position";
import { ChangeStepsList } from "../../change-steps-list";
import { ChartGuideline, ChartTooltip } from "../shared/chart-crosshair/chart-crosshair";
import { useChartCrosshair } from "../shared/chart-crosshair/use-chart-crosshair";
import { ChartDefaultStartline } from "../shared/chart-default-startline";
import { CurveArea } from "../shared/curve-area/curve-area";
import { TimeframeTicks } from "../shared/timeframe-ticks";

interface PerformanceChartViewportProps {
    assetsKlines: KeyedKlines[];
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

    const assetsChanges: KeyedChanges[] = calculateKlinesChanges(assetsKlines);
    const changesValues: Change[] = assetsChanges.flatMap(a => a.changes);
    const changeBounds: ChangeBounds = getChangeBounds({
        changes: changesValues,
        canvasRect,
    });

    const assetsChangePoints = scaleKeyedChangesToPoints({
        keyedChanges: assetsChanges,
        changeBounds,
    });

    const lastPoints = getLastChangePoints(assetsChangePoints);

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
        ? buildCurvesFromPoints({
            keyedChangePoints: assetsChangePoints,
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
                                        keyedChangePoints={ assetsChangePoints }
                                    />
                                )
                                : (
                                    <ChartDefaultStartline
                                        canvasRect={ canvasRect }
                                    />
                                )
                        }
                        {
                            snappedCrosshair && canvasRect
                                ? (
                                    <ChartGuideline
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
                                const color = colorsMap.get(p.key);

                                return p.key && (
                                    <ChartPointMarker
                                        key={ p.key }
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
                            backgroundColor={ `var(${colorsMap.get(highestLastPoint.key)})` }
                            value={ formatChange(
                                Number(highestLastPoint.point.changeValues.value)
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
                keyedChangePoints={ assetsChangePoints }
                timeframeKey={ timeframeKey }
                canvasRect={ canvasRect }
                isLoading={ !hasData }
                timeframesCanvasMap={ timeframesCanvasMap }
            />
            {
                snappedCrosshair && crosshairPoint
                    ? (
                        <ChartTooltip
                            anchors={ snappedCrosshair?.anchors }
                            colorsMap={ colorsMap }
                            symbolFormatter={ (symbol) => formatSymbol({
                                symbol, letterCase: 'capitalize',
                            }) }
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
