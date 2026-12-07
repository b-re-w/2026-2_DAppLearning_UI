// [Number]
// Visitors
// Live Surveys
// Archived Surveys

import TrendCard from "../components/trend-card";

// [Graph]
// time x Live Surveys
// time x Archived Surveys

export default function Dashboard() {
  return (
    <div className="grid grid-cols-3 gap-5 mt-10 mx-15">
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
  );
}
