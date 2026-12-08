import { ColorsMap } from "@/lib/charts/colors";
import { KeyedChangePoints } from "@/lib/math/change";
import { Point } from "@/lib/math/position";
import { useCurveHover } from "./use-curve-hover";

export interface Curve {
    key: string;
    line: string;
    fill: string;
};

interface CurveAreaProps {
    curves: Curve[];
    colorsMap: ColorsMap;
    cursorPosition?: Point | null;
    keyedChangePoints: KeyedChangePoints[];
};

export function CurveArea({
    curves,
    colorsMap,
    cursorPosition,
    keyedChangePoints,
}: CurveAreaProps) {
    const hoveredCurve = useCurveHover(
        keyedChangePoints,
        cursorPosition ?? null,
    );

    return (
        curves.map((curve) => {
            const isHovered = !(hoveredCurve && curve.key !== hoveredCurve);

            return (
                <g
                    key={ curve.key }
                    opacity={
                        isHovered
                            ? 100
                            : 0
                    }
                    style={ {
                        pointerEvents: isHovered
                            ? 'auto'
                            : 'none'
                    } }
                >
                    <path
                        d={ curve.fill }
                        fill={ `var(${colorsMap.get(curve.key)}-secondary)` }
                        opacity={ 0.85 }
                        style={ {
                            pointerEvents: 'none',
                        } }
                    />
                    <path
                        d={ curve.line }
                        fill="none"
                        stroke={ `var(${colorsMap.get(curve.key)})` }
                        strokeWidth={ 1.8 }
                    />
                </g>
            );
        })
    )
}
