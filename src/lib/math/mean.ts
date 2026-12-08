interface CalculateArithmeticMeanParams {
    sum: number;
    n: number;
};

export function calculateArithmeticMean({
    sum,
    n,
}: CalculateArithmeticMeanParams) {
    if (
        n <= 0
        ||
        sum <= 0
        ||
        isNaN(n)
        ||
        isNaN(sum)
    ) {
        return 0;
    };

    return (
        sum / n
    );
};
