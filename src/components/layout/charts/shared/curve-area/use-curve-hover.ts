import { KeyedChangePoints } from "@/lib/math/change";
import { findClosestPoint, findHypotenuse, Point } from "@/lib/math/position";
import { useMemo } from "react";

export function useCurveHover(
    keyedChangePoints: KeyedChangePoints[],
    cursorPosition?: Point | null,
    maxDistance: number = 5,
) {
    const hoveredCurve = useMemo(() => {
        if (!cursorPosition || keyedChangePoints.length === 0) {
            return null;
        };

        let key: string | null = null;
        let minDistance = maxDistance;

        for (const asset of keyedChangePoints) {
            const closestPoint = findClosestPoint({
                points: asset.points.map(p => p.position),
                targetPoint: cursorPosition,
                findBy: 'xy',
                maxDistance,
            });

            if (!closestPoint) continue;
            const distance = findHypotenuse(closestPoint, cursorPosition);

            if (distance < minDistance) {
                minDistance = distance;
                key = asset.key;
            };

            return key;
        }
    }, [cursorPosition, keyedChangePoints, maxDistance]);

    return hoveredCurve;
}
