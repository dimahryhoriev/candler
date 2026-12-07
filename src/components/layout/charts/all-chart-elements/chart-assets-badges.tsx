import { ColorsMap } from "@/lib/charts/colors";
import { formatSymbol } from "@/lib/format";

interface ChartAssetBadgeProps {
    symbols: string[];
    colorsMap: ColorsMap;
    limit: number;
};

export function ChartAssetsBadges({
    symbols,
    colorsMap,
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
                symbols.length
                    ? (
                        symbols.map(
                            (symbol) => {
                                const color = colorsMap.get(symbol);
                                const formattedSymbol = formatSymbol(
                                    symbol,
                                    'capitalize'
                                );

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
