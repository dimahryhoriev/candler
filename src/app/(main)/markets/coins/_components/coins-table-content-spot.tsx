import { useSpotAssets } from "@/hooks/assets/use-spot-assets";
import { getAssetsSymbols } from "@/lib/assets/assets-unpackers";
import { useTimeframesChangesStore } from "@/store/use-timeframes-changes-store";
import { useEffect, useMemo } from "react";
import { CoinsTableTab } from "./coins-table";
import { CoinsTableBody } from "./coins-table-body";
import { ColumnSortConfig } from "./coins-table.config";

interface CoinsTableContentSpotParams {
    limit: number;
    tab: CoinsTableTab;
    sort: ColumnSortConfig;
};

export function CoinsTableContentSpot({
    limit,
    tab,
    sort,
}: CoinsTableContentSpotParams) {
    const { assets } = useSpotAssets({
        limit,
        categoryOptions: {
            stables: false,
            majors: true,
            altcoins: true,
        },
        ...sort,
    });

    const symbols = useMemo(() => getAssetsSymbols(assets), [assets]);
    const loadChanges = useTimeframesChangesStore(s => s.loadChanges);

    useEffect(() => {
        loadChanges(symbols);
    }, [loadChanges, symbols])

    return (
        <CoinsTableBody
            assets={ assets }
            tab={ tab }
            market="spot"
        />
    );
}
