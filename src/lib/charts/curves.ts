import { CanvasRect } from "@/hooks/use-canvas-rect";
import { KeyedChangePoints } from "../math/change";

export function buildCurvesFromPoints({
    keyedChangePoints,
    canvasRect,
}: {
    keyedChangePoints: KeyedChangePoints[];
    canvasRect: CanvasRect;
}) {
    return (
        keyedChangePoints.map(
            (item) => {
                const points = item.points;
                const key = item.key;
                const line = points.reduce(
                    (acc, point, index) => (
                        index === 0
                            ? `M ${point.position.x} ${point.position.y}`
                            : `${acc} L ${point.position.x} ${point.position.y}`
                    ),
                    ''
                );

                const fill = (
                    line
                    + `L ${canvasRect.width} ${canvasRect.height}`
                    + `L ${points[0].position.x} ${canvasRect.height}`
                    + `L ${points[0].position.x} ${points[0].position.y}`
                )

                return {
                    key,
                    line,
                    fill,
                };
            }
        )
    );
}
