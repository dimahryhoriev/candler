import { formatChange, formatNumber } from "@/lib/format";

interface ChangeStepsListProps {
    changeSteps: number[];
    isLoading: boolean;
    formatter?: (value: number) => string;
};

export function ChangeStepsList({
    changeSteps,
    isLoading,
    formatter = formatChange,
}: ChangeStepsListProps) {
    return (
        <div
            className="
                flex flex-col gap-8 h-full
                w-fit whitespace-nowrap
            "
        >
            {
                !isLoading
                    ? (
                        changeSteps.map(
                            (change, index) => (
                                <span
                                    className="text-xs"
                                    key={ `${index}` }
                                >
                                    { formatter(change) }
                                </span>
                            )
                        )
                    )
                    : Array.from(
                        { length: 8 },
                        (_, index) => (
                            <span
                                className="text-xs"
                                key={ `${index}` }
                            >
                                {
                                    formatter(Number(formatNumber({ value: '0' })))
                                }
                            </span>
                        )
                    )
            }
        </div>
    );
};
