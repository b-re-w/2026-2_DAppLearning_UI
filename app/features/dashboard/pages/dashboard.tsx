// [Number]
// Visitors
// Live Surveys
// Archived Surveys

import TrendCard from "../components/trend-card";
import { TrendChart } from "../components/trend-chart";

// [Graph]
// time x Live Surveys
// time x Archived Surveys

const data = [
  { date: "2026-11-01", data: 186 },
  { date: "2026-11-02", data: 205 },
  { date: "2026-11-03", data: 237 },
  { date: "2026-11-04", data: 173 },
  { date: "2026-11-05", data: 209 },
  { date: "2026-11-06", data: 264 },
  { date: "2026-11-09", data: 230 },
  { date: "2026-11-10", data: 312 },
];

export default function Dashboard() {
  return (
    <div className="flex flex-col items-center justify-center mx-15 pb-20">
      <div className="grid grid-cols-3 mt-10 gap-5 w-full">
        <TrendCard
          title={"Total Visitors"}
          value={"123,123,123"}
          trendValue={"200%"}
          trendMessage={"Trending up"}
          periodMessage={"last 6 months"}
        />
        <TrendCard
          title={"Live Surveys"}
          value={"123"}
          trendValue={"200%"}
          trendMessage={"Trending up"}
          periodMessage={"last 6 months"}
        />
        <TrendCard
          title={"Archived Surveys"}
          value={"123,123"}
          trendValue={"200%"}
          trendMessage={"Trending up"}
          periodMessage={"last 6 months"}
        />
      </div>
      <div className="grid grid-cols-2 mt-5 gap-5 w-full">
        <TrendChart
          title={"Live Surveys"}
          description={"Daily live survey count"}
          trendMessage={""}
          periodMessage={""}
          chartData={data}
        />
        <TrendChart
          title={"Archived Surveys"}
          description={"Daily archived surveys count"}
          trendMessage={""}
          periodMessage={""}
          chartData={data}
        />
      </div>
    </div>
  );
}
