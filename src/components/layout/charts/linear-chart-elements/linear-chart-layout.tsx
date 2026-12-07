import { TimeframeKey } from "@/lib/charts/timeframes";
import { TimeframeSelector } from "../all-chart-elements/timeframe-selector";

interface LinearChartLayoutProps {
    title: string;
    viewport: React.ReactNode;
    legend?: React.ReactNode;
    timeframeKey: TimeframeKey;
    onTimeframeChange: (value: TimeframeKey) => void;
};

export function LinearChartLayout({
    title,
    viewport,
    legend,
    timeframeKey,
    onTimeframeChange,
}: LinearChartLayoutProps) {
    return (
        <div className="flex flex-col gap-5 w-full">
            <span className="text-xl font-medium w-fit">
                { title }
            </span>

            { viewport }

            { legend }

            <TimeframeSelector
                timeframeKey={ timeframeKey }
                onChange={ onTimeframeChange }
            />
        </div>
    );
}
