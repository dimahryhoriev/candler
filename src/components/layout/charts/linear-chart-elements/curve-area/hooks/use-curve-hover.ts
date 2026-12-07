import { AssetChangePoints } from "@/lib/assets/assets-calculations";
import { findClosestPoint, findHypotenuse, Point } from "@/lib/math/point";
import { useMemo } from "react";

export function useCurveHover(
    assetsChangePoints: AssetChangePoints[],
    cursorPosition?: Point | null,
    maxDistance: number = 5,
) {
    const hoveredCurve = useMemo(() => {
        if (!cursorPosition || assetsChangePoints.length === 0) {
            return null;
        };

        let symbol: string | null = null;
        let minDistance = maxDistance;

        for (const asset of assetsChangePoints) {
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
                symbol = asset.symbol;
            };

            return symbol;
        }
    }, [cursorPosition, assetsChangePoints, maxDistance]);

    return hoveredCurve;
}
