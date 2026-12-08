import { ChartBadge } from "@/components/ui/chart/chart-badge";
import { ChartPointMarker } from "@/components/ui/chart/chart-point-marker";
import { useCanvasRect } from "@/hooks/use-canvas-rect";
import { getAssetCategory } from "@/lib/assets/assets-categories";
import { ColorsMap } from "@/lib/charts/colors";
import { buildCurvesFromPoints } from "@/lib/charts/curves";
import { snapChartCrosshair } from "@/lib/charts/snapping";
import { TimeframeKey, timeframesCanvasMap } from "@/lib/charts/timeframes";
import { capitalizeString, formatNumber } from "@/lib/format";
import { calculateKlinesAggregatedCVD, KeyedKlines } from "@/lib/klines/klines-calculations";
import { calculateChangeSteps, Change, ChangeBounds, getChangeBounds, getLastChangePoints, KeyedChangePoints, scaleKeyedChangesToPoints } from "@/lib/math/change";
import { findHighestCanvasPoint } from "@/lib/math/position";
import { ChangeStepsList } from "../../change-steps-list";
import { ChartGuideline, ChartTooltip } from "../shared/chart-crosshair/chart-crosshair";
import { useChartCrosshair } from "../shared/chart-crosshair/use-chart-crosshair";
import { ChartDefaultStartline } from "../shared/chart-default-startline";
import { CurveArea } from "../shared/curve-area/curve-area";
import { TimeframeTicks } from "../shared/timeframe-ticks";

interface CvdChartViewportProps {
    keyedKlines: KeyedKlines[];
    colorsMap: ColorsMap;
    timeframeKey: TimeframeKey;
    isLoading: boolean;
};

export function CvdChartViewport({
    keyedKlines,
    colorsMap,
    timeframeKey,
    isLoading,
}: CvdChartViewportProps) {
    const { canvasRef, canvasRect } = useCanvasRect();

    const hasData = !isLoading && Boolean(keyedKlines?.length);

    const {
        point: crosshairPoint,
        onPointerMove,
        onPointerLeave,
    } = useChartCrosshair();

    const majorsCvdChanges: Change[] = calculateKlinesAggregatedCVD(
        keyedKlines.filter((item) => (
            getAssetCategory(item.key) === 'majors'
        )) ?? []
    );

    const altcoinsCvdChanges: Change[] = calculateKlinesAggregatedCVD(
        keyedKlines.filter((item) => (
            getAssetCategory(item.key) === 'altcoins'
        )) ?? []
    );

    const isCvdChanges = majorsCvdChanges.length && altcoinsCvdChanges.length;

    const changeBounds: ChangeBounds = getChangeBounds({
        changes: [...majorsCvdChanges, ...altcoinsCvdChanges],
        canvasRect,
    });

    const cvdChangePoints: KeyedChangePoints[] = scaleKeyedChangesToPoints({
        keyedChanges: isCvdChanges
            ? [
                { key: 'majors', changes: majorsCvdChanges },
                { key: 'altcoins', changes: altcoinsCvdChanges }
            ]
            : [],
        changeBounds,
    });

    const lastPoints = getLastChangePoints(cvdChangePoints);

    const highestPosition = findHighestCanvasPoint(
        lastPoints.map(p => p.point.position)
    );

    const highestLastPoint = highestPosition
        ? lastPoints.find(p => highestPosition.y === p.point.position.y)
        : undefined

    const basePoints = cvdChangePoints[0]?.points;
    const snappedCrosshair = crosshairPoint && basePoints?.length
        ? snapChartCrosshair(cvdChangePoints, crosshairPoint)
        : null

    const curves = (canvasRect && isCvdChanges)
        ? buildCurvesFromPoints({
            keyedChangePoints: cvdChangePoints,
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
                                        keyedChangePoints={ cvdChangePoints }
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
                            value={ formatNumber({
                                value: String(highestLastPoint.point.changeValues.value),
                                notation: 'compact',
                            }) }
                        />
                    }
                </div>
                {
                    <ChangeStepsList
                        changeSteps={ changeSteps }
                        formatter={ (value) => (
                            formatNumber({ value: String(value), notation: 'compact' })
                        ) }
                        isLoading={ !hasData }
                    />
                }
            </div>
            <TimeframeTicks
                keyedChangePoints={ cvdChangePoints }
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
                            symbolFormatter={ (value) => capitalizeString(value) }
                            changeFormatter={ (value) => formatNumber(
                                { value: String(value) ?? '', notation: 'compact' }
                            ) }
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
