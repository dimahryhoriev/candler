import { CvdChart } from "@/components/layout/charts/cvd-chart/cvd-chart";
import { PerformanceChart } from "@/components/layout/charts/performance-chart/performance-chart";
import { Heading } from "@/components/ui/heading";

export default function MarketsChartsPage() {
    const headingDescription = "Track normalized percentage price changes across market tiers in real time. Benchmark altcoins momentum against Bitcoin and Ethereum over any timeframe to spot sector rotations and trend reversals."

    return (
        <div className="flex flex-col gap-14">
            <Heading
                className="w-1/2"
                title="Comparative Performance Charts"
                description={ headingDescription }
                size="lg"
            />
            <PerformanceChart assetsCategory="majors" />
            <PerformanceChart assetsCategory="altcoins" />
            <CvdChart />
        </div>
    );
};
