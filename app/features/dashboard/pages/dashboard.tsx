// [Number]
// Visitors
// Live Surveys
// Archived Surveys

import TrendCard from "../components/trend-card";
import { TrendChart } from "../components/trend-chart";
import type { Route } from "./+types/dashboard";
import { supabase } from "~/postgres/supabase-client";
import { DateTime } from "luxon";
import { getNumberData } from "../query";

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

export const loader = async ({ request }: Route.LoaderArgs) => {
  await supabase.rpc("increment_daily_visitor", {
    day: DateTime.now().startOf("day").toISO({ includeOffset: false }),
  });
  const thisWeekStart = DateTime.now()
    .startOf("week")
    .toISO({ includeOffset: false });
  const thisWeekEnd = DateTime.now().toISO({ includeOffset: false });
  const lastWeekStart = DateTime.now()
    .startOf("week")
    .minus({ week: 1 })
    .toISO({ includeOffset: false });
  const { data: liveSurveyCount } = await supabase
    .from("daily_live_survey")
    .select("count, created_at")
    .order("created_at");
  let formedLivedSurveyCount = [
    {
      date: "",
      data: 0,
    },
  ];
  if (liveSurveyCount) {
    formedLivedSurveyCount = liveSurveyCount.map((c) => {
      return {
        date: c.created_at!.slice(0, 10),
        data: c.count!,
      };
    });
  }

  const numberCard = await getNumberData(lastWeekStart, thisWeekStart, thisWeekEnd);
  return {
    ...numberCard,
    formedLivedSurveyCount,
  };
};

export default function Dashboard({ loaderData }: Route.ComponentProps) {
  return (
    <div className="flex flex-col items-center justify-center mx-15 pb-20">
      <div className="grid grid-cols-3 mt-10 gap-5 w-full">
        <TrendCard
          title={"Total Visitors"}
          value={loaderData.value}
          trendValue={loaderData.trendValue + "%"}
          trendMessage={loaderData.upAndDown ? "Trending Up" : "Trending Down"}
          periodMessage={"last 7 days"}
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
          chartData={loaderData.formedLivedSurveyCount}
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
