import { ColorsMap } from "@/lib/charts/colors";

interface ChartAssetBadgeProps {
    values: string[];
    colorsMap: ColorsMap;
    limit: number;
    formatter?: (value: string) => string;
};

export function ChartAssetsBadges({
    values,
    colorsMap,
    formatter,
    limit,
}: ChartAssetBadgeProps) {
    return (
        <ul
            className="
            text-sm text-muted-foreground
            flex gap-6 justify-center
        "
        >
            {
                values.length
                    ? (
                        values.map(
                            (v) => {
                                const color = colorsMap.get(v);
                                const formattedSymbol = formatter
                                    ? formatter(v)
                                    : v

                                return (
                                    <li
                                        className="
                                        flex items-center gap-1
                                    "
                                        key={ formattedSymbol }
                                    >
                                        <div
                                            className='w-2 h-2 rounded-full'
                                            style={ {
                                                backgroundColor: `var(${color})`,
                                            } }
                                        />
                                        <span>
                                            { formattedSymbol }
                                        </span>
                                    </li>
                                )
                            }
                        )
                    )
                    : Array.from(
                        { length: limit },
                        (_, index) => (
                            <li
                                className="
                                flex items-center gap-1
                            "
                                key={ index }
                            >
                                <div
                                    className='w-2 h-2 rounded-full'
                                    style={ {
                                        backgroundColor: `var(--muted)`,
                                    } }
                                />
                                <span>
                                    --
                                </span>
                            </li>
                        )
                    )
            }
        </ul>
    );
};
