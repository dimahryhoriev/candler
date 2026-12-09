import { TimeframeTickFormat } from "./charts/timeframes";

type DateTimeFormat = TimeframeTickFormat | 'DMY';
type LetterCase = 'upper' | 'lower' | 'capitalize';

export const dateTimeFormatters: Record<DateTimeFormat, Intl.DateTimeFormat> = {
    H: new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', hour12: false }),
    D: new Intl.DateTimeFormat(undefined, { weekday: 'short' }),
    W: new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short' }),
    M: new Intl.DateTimeFormat(undefined, { month: 'short' }),
    Y: new Intl.DateTimeFormat(undefined, { year: 'numeric' }),
    DMY: new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short', year: 'numeric' }),
};

function findNonZeroValue(
    value: string,
) {
    const firstNonZeroValue = /[1-9]/.exec(value);
    if (!firstNonZeroValue) {
        return {
            value: null,
            index: null,
        };
    };

    return {
        value: firstNonZeroValue?.[0],
        index: firstNonZeroValue?.index,
    };
};

interface FormatNumberParams {
    value?: string;
    notation?: 'standard' | 'compact';
    decimals?: boolean;
};

export function formatNumber({
    value,
    notation = 'standard',
    decimals = true,
}: FormatNumberParams) {
    if (!value) {
        return (
            '-- --'
        );
    };

    if (notation === 'compact') {
        return Number(value).toLocaleString('en-US', {
            notation: 'compact',
            maximumFractionDigits: 2,
        }).replace(/([KMBTQ])$/, ' $1');
    };

    const [int, fract = '00'] = value.split('.');

    const intNonZeroValue = findNonZeroValue(int);
    const fractNonZeroValue = findNonZeroValue(fract);

    const formattedInt =
        intNonZeroValue.index !== null
            ? Number(int.slice(intNonZeroValue.index))
                .toLocaleString('en-US')
            : '0'

    if (!decimals) return formattedInt;

    const formattedFract =
        fractNonZeroValue.index !== null
            ? fract.slice(0, fractNonZeroValue.index + 3)
            : '00'

    return (
        `${formattedInt}.${formattedFract}`
    );
};

export function formatChange(
    change: number,
) {
    return (
        `${change > 0 ? '+' : ''}${change.toFixed(2)}%`
    );
};

interface FormatSymbolProps {
    symbol: string,
    letterCase: LetterCase,
};

export function formatSymbol({
    symbol,
    letterCase
}: FormatSymbolProps) {
    if (!symbol) return '--';

    const formattedSymbol = `${symbol.slice(0, -4)}`;

    switch (letterCase) {
        case 'upper': return formattedSymbol.toUpperCase();
        case 'lower': return formattedSymbol.toLowerCase();
        case 'capitalize': return capitalizeString(formattedSymbol);
    };
};

export function formatDate({
    dateMs,
    formatKey,
}: {
    dateMs: number;
    formatKey: TimeframeTickFormat;
}) {
    return (
        dateTimeFormatters[formatKey].format(
            dateMs
        )
    );
};

export function capitalizeString(
    string: string,
) {
    return (
        (
            string.charAt(0).toUpperCase()
        )
        +
        (
            string.slice(1).toLowerCase()
        )
    );
};

export function formatDefaultName(
    email: string,
) {
    const fallbackName = 'User';
    if (!email.includes("@")) return fallbackName;

    const defaultName = capitalizeString(email.split("@")[0]);
    if (!defaultName) return fallbackName;

    return defaultName;
};
