import { SpotAsset } from "@/store/use-spot-tickers-store";

export function getAssetsSymbols(
    assets: (SpotAsset | undefined)[],
) {
    return (
        assets
            ?.map((a) => a?.s)
            .filter(
                (s): s is string => Boolean(s)
            )
        ??
        []
    );
};
