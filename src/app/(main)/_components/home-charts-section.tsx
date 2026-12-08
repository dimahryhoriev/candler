'use client'

import { PerformanceChart } from "@/components/layout/charts/performance-chart/performance-chart";

export function HomeChartsSection() {
    return (
        <div
            className="
                flex justify-start gap-14
            "
        >
            <PerformanceChart
                assetsCategory="majors"
            />
            <PerformanceChart
                assetsCategory="altcoins"
            />
        </div>
    )
};
