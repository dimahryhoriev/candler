import { TimeframeKey, timeframesCanvasMap } from "@/lib/charts/timeframes";
import { ToggleGroup, ToggleGroupItem } from "../../../ui/toggle-group";

export function TimeframeSelector({
    timeframeKey,
    onChange,
}: {
    timeframeKey: TimeframeKey;
    onChange: (value: TimeframeKey) => void;
}) {
    return (
        <ToggleGroup
            type="single"
            value={ timeframeKey }
            onValueChange={
                (value: TimeframeKey) => {
                    if (value) onChange(value);
                }
            }
            className="justify-center gap-1 w-full"
        >
            {
                Object
                    .keys(timeframesCanvasMap)
                    .map(
                        (timeframe) => (
                            <ToggleGroupItem
                                key={ timeframe }
                                value={ timeframe }
                                className="cursor-pointer"
                            >
                                { timeframe }
                            </ToggleGroupItem>
                        )
                    )
            }
        </ToggleGroup>
    )
}
