import { useFuturesAssets } from "@/hooks/assets/use-futures-assets";
import { CoinsTableTab } from "./coins-table";
import { CoinsTableBody } from "./coins-table-body";
import { ColumnSortConfig } from "./coins-table.config";

interface CoinsTableContentFuturesParams {
    limit: number;
    tab: CoinsTableTab;
    sort: ColumnSortConfig;
};

export function CoinsTableContentFutures({
    limit,
    tab,
    sort,
}: CoinsTableContentFuturesParams) {
    const { assets } = useFuturesAssets({
        limit,
        categoryOptions: {
            stables: false,
            majors: true,
            altcoins: true,
        },
        ...sort,
    });

    return (
        <CoinsTableBody
            assets={ assets }
            tab={ tab }
            market="futures"
        />
    );
}
