import { TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { ArrowDown } from "lucide-react";
import { CoinsTableMarket, CoinsTableTab } from "./coins-table";
import { ColumnSortConfig, markets, tabColumns } from "./coins-table.config";

interface CoinsTableHeaderParams {
    tab: CoinsTableTab;
    market: CoinsTableMarket;
    sort: ColumnSortConfig;
    onSortConfigChange: (sortConfig: ColumnSortConfig) => void;
};

export function CoinsTableHeader({
    tab,
    market,
    sort,
    onSortConfigChange,
}: CoinsTableHeaderParams) {
    const assetsCount = markets[market].useTotalCount();

    return (
        <TableHeader>
            <TableRow>
                {
                    tabColumns[tab].map((tc) => {
                        const isActive = tc.sort?.sortOption === sort?.sortOption
                            && (
                                !tc.sort?.timeframeKey ||
                                tc.sort.timeframeKey === sort.timeframeKey
                            );

                        return (
                            <TableHead
                                key={ tc.key }
                                onClick={ () => {
                                    if (!tc.sort) return;
                                    onSortConfigChange({
                                        ...tc.sort,
                                        sortOrder: isActive && sort.sortOrder === 'desc'
                                            ? 'asc'
                                            : 'desc'
                                    })
                                } }
                                className={
                                    cn(
                                        'hover:bg-muted font-normal bg-background',
                                        'transition-all duration-200 border-t border-border',
                                        'text-[13px] text-zinc-500 px-4',
                                        tc.key === 'asset' && [
                                            'group-data-[scrolled-x=true]/table:shadow-md',
                                            'sticky left-0',
                                        ],
                                        tc.sort ? 'cursor-pointer select-none' : 'cursor-default',
                                        isActive && 'text-foreground font-medium',
                                    )
                                }
                            >
                                <div
                                    className={
                                        cn(
                                            'flex items-center gap-1 justify-end',
                                            tc.key === 'asset' && 'justify-start',
                                            tc.key === 'rank' && 'justify-center w-20',
                                        )
                                    }
                                >
                                    {
                                        isActive && (
                                            <ArrowDown
                                                size={ 15 }
                                                className={ cn(
                                                    'transition-transform duration-200',
                                                    'shrink-0',
                                                    sort.sortOrder === 'asc' && 'rotate-180'
                                                ) }
                                            />
                                        )
                                    }
                                    { tc.label }
                                    {
                                        tc.key === 'asset' && (
                                            <span className="text-foreground">
                                                { ` (${assetsCount})` }
                                            </span>
                                        )
                                    }
                                </div>
                            </TableHead>
                        );
                    })
                }
            </TableRow>
        </TableHeader>
    );
};
