import { CanvasRect } from "@/hooks/use-canvas-rect";
import { Point } from "./position";

export type Change = {
    value: number;
    openTime: number;
    closeTime: number;
};

export type ChangeLimits = {
    minTime: number;
    maxTime: number;
    minChange: number;
    maxChange: number;
};

export type ChangeBounds = {
    time: { min: number; max: number };
    change: { min: number; max: number };
    size: { width: number; height: number };
};

export type KeyedChanges = {
    key: string;
    changes: Change[];
};

export type ChangePoint = {
    position: Point;
    changeValues: Change;
}

export type KeyedChangePoints = {
    key: string;
    points: ChangePoint[];
};

export type ChangeArea = Record<string, number>;

export function calculateChangePercent({
    openValue,
    closeValue,
}: {
    openValue: number,
    closeValue: number,
}) {
    return (
        openValue > 0
            ? ((closeValue - openValue) / openValue) * 100
            : 0
    );
};

export function calculateChangeSteps({
    limit,
    minChange,
    maxChange,
}: {
    limit: number;
    minChange: number;
    maxChange: number;
}) {
    if (limit <= 0) return [];
    if (limit === 1) return [0];

    const step = (maxChange - minChange) / (limit - 1);

    return Array.from(
        { length: limit },
        (_, i) => {
            return maxChange - (i * step);
        },
    );
};

export function scaleChangeToPoint({
    changeBounds,
    currChange,
    currTime,
}: {
    changeBounds: ChangeBounds;
    currChange: number;
    currTime: number;
}) {
    const { time, change, size } = changeBounds;
    const timeRange = time.max - time.min || 1;
    const changeRange = change.max - change.min || 1;

    const yRatio = ((currChange - change.min) / changeRange);
    const xRatio = ((currTime - time.min) / timeRange);

    return {
        x: xRatio * size.width,
        y: size.height - (yRatio * size.height),
    };
};

export function getChangeLimits(
    changes: Change[],
): ChangeLimits {
    let minTime = Infinity;
    let maxTime = -Infinity;
    let minChange = Infinity;
    let maxChange = -Infinity;

    for (const c of changes) {
        if (c.openTime < minTime) minTime = c.openTime;
        if (c.closeTime > maxTime) maxTime = c.closeTime;
        if (c.value < minChange) minChange = c.value;
        if (c.value > maxChange) maxChange = c.value;
    };

    return {
        minTime,
        maxTime,
        minChange,
        maxChange,
    };
};

interface GetChangeBoundsParams {
    changes: Change[];
    canvasRect?: CanvasRect;
};

export function getChangeBounds({
    changes,
    canvasRect
}: GetChangeBoundsParams) {
    const {
        minTime,
        maxTime,
        minChange,
        maxChange,
    } = getChangeLimits(changes);

    return {
        time: { min: minTime, max: maxTime },
        change: { min: minChange, max: maxChange },
        size: { width: canvasRect?.width ?? 0, height: canvasRect?.height ?? 0 },
    }
}

export function getLastChangePoints(
    keyedChangePoints: KeyedChangePoints[],
) {
    return keyedChangePoints.map((item) => ({
        key: item.key,
        point: item.points[item.points.length - 1],
    }));
};

interface ScaleKeyedChangesToPointsParams {
    keyedChanges: KeyedChanges[],
    changeBounds: ChangeBounds,
};

export function scaleKeyedChangesToPoints({
    keyedChanges,
    changeBounds,
}: ScaleKeyedChangesToPointsParams): KeyedChangePoints[] {
    const areas = scaleKeyedChangesToArea(
        keyedChanges,
        changeBounds,
    );

    return (
        keyedChanges
            .sort((a, b) => {
                const maxA = areas[a.key];
                const maxB = areas[b.key];
                return maxB - maxA;
            })
            .map((item) => {
                const key = item.key;
                const points = item.changes.map((c, index) => {
                    const position = scaleChangeToPoint({
                        changeBounds,
                        currChange: c.value,
                        currTime: index === 0
                            ? c.openTime
                            : c.closeTime,
                    });

                    return {
                        position,
                        changeValues: c,
                    }
                });

                return {
                    key,
                    points,
                };
            })
    );
};

export function scaleKeyedChangesToArea(
    keyedChanges: KeyedChanges[],
    changeBounds: ChangeBounds,
): ChangeArea {
    const min = changeBounds.change.min;

    return (
        Object.fromEntries(
            keyedChanges.map(
                (item) => {
                    const key = item.key;
                    const area = item.changes.reduce(
                        (acc, curr) => acc + (curr.value - min),
                        0,
                    );

                    return [
                        key,
                        area,
                    ];
                },
            )
        )
    );
};
