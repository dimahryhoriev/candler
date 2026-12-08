import { Point } from "@/lib/math/position";
import { cn } from "@/lib/utils";

interface ChartBadgeProps {
    label?: string;
    value: string;
    position: Point;
    backgroundColor: string;
    className?: string;
};

export function ChartBadge({
    label = '',
    value,
    position,
    backgroundColor,
    className,
}: ChartBadgeProps) {
    const paddingX = 6;
    const offsetX = 12 - paddingX;

    return (
        <div
            className={ cn(
                'absolute flex flex-col font-medium',
                'whitespace-nowrap text-xs text-white',
                `px-[6px] py-[2px]`,
                className,
            ) }
            style={ {
                transform: 'translateY(-50%)',
                left: position.x + offsetX,
                top: position.y,
                backgroundColor,
            } }
        >
            { `${label}${value}` }
        </div>
    )
};
