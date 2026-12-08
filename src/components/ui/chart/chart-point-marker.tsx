import { Point } from "@/lib/math/position";

interface ChartPointMarkerProps {
    position: Point;
    color?: string;
};

export function ChartPointMarker({
    position,
    color = '--foreground',
}: ChartPointMarkerProps) {
    return (
        <g
            style={ {
                transform: `translate(${position.x}px, ${position.y}px)`
            } }
        >
            <circle
                r={ 5 }
                fill={ color }
                className="
                    animate-ping origin-center opacity-75
                    [transform-box:fill-box]
                "
            />
            <circle
                r={ 3 }
                fill={ color }
            />
        </g>
    );
};
