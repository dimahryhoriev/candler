import { TableCell } from "@/components/ui/table";
import { getAssetCategory } from "@/lib/assets/assets-categories";
import { capitalizeString } from "@/lib/format";

export function CoinsTableCategoryCell({
    symbol,
}: {
    symbol?: string;
}) {
    if (!symbol) {
        return (
            <TableCell>--</TableCell>
        );
    };

    const category = getAssetCategory(symbol);

    return (
        <TableCell>
            {
                capitalizeString(category)
            }
        </TableCell>
    );
};
