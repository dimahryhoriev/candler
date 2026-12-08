import { formatSymbol } from "../format";

export type AssetCategory = 'stables' | 'majors' | 'altcoins';

type CategoriesPriorityRecord = Record<AssetCategory, number>;

export const categoriesPriority = {
    majors: 1,
    altcoins: 2,
    stables: 3,
} as const satisfies CategoriesPriorityRecord;

export interface AssetsCategoryOptions {
    stables?: boolean;
    majors?: boolean;
    altcoins?: boolean;
};

export function getAssetCategory(
    symbol: string,
) {
    const formattedSymbol = formatSymbol({
        symbol,
        letterCase: 'upper',
    });

    const isStable = (
        /^USD|USD$/i.test(formattedSymbol)
        ||
        stables.has(formattedSymbol)
        ||
        /^(EUR|GBP|TRY|BRL)|(EUR|GBP|TRY|BRL)$/i.test(formattedSymbol)
    );

    if (isStable) return 'stables';
    if (majors.has(formattedSymbol)) return 'majors';
    return 'altcoins';
};

export const majors = new Set([
    'BTC', 'ETH',
]);

export const stables = new Set([
    'USDC', 'FDUSD', 'TUSD', 'USDP',
    'USDD', 'DAI', 'FRAX', 'PYUSD',
    'USDE', 'BUSD', 'EUR', 'AEUR',
    'EURI', 'TRY', 'BRL', 'GBP',
    'ARS', 'UAH', 'BIDR', 'ZAR',
    'USD1', 'RLUSD', 'U'
]);
