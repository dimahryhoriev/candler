import { getOldestAsset } from "../assets/assets-filters";
import { ChangePoint, KeyedChangePoints } from "../math/change";
import { findClosestPoint, Point } from "../math/position";

export type ChartAnchor = {
    key: string;
    point: ChangePoint;
};

export type Crosshair = {
    positionX: number;
    timeMs: number;
    anchors: ChartAnchor[];
};

export function snapChartCrosshair(
    assetsChangePoints: KeyedChangePoints[],
    crosshairPoint: Point,
): Crosshair {
    const oldestAsset = getOldestAsset(assetsChangePoints);
    const basePoints = oldestAsset?.points ?? [];
    const basePoint = findClosestPoint({
        points: basePoints.map(p => p.position),
        targetPoint: crosshairPoint,
        findBy: 'x',
    });

    const positionX = basePoint?.x ?? crosshairPoint.x;

    return {
        positionX,
        timeMs:
            oldestAsset?.points.find(
                p => p.position.x === positionX
            )?.changeValues.openTime
            ??
            0,
        anchors:
            assetsChangePoints.map(
                (a) => {
                    const points = a.points.map(p => p.position);
                    const key = a.key;
                    const closestPoint = findClosestPoint({
                        points,
                        targetPoint: { x: positionX, y: crosshairPoint.y },
                        findBy: 'x',
                    });

                    if (!closestPoint) return null;

                    return {
                        key,
                        point: {
                            position: closestPoint,
                            changeValues: a.points.find(
                                p => p.position.x === closestPoint.x
                            )?.changeValues
                        },
                    }
                }
            )
                .filter(
                    (anchor): anchor is ChartAnchor => (
                        anchor !== null
                    )
                )
    };
}
