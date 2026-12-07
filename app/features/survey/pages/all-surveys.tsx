import { createPublicClient, getContract, http } from "viem";
import { hardhat } from "viem/chains";
import SurveyCard from "../components/survey-card";
import { SURVEY_ABI, SURVEY_FACTORY, SURVEY_FACTORY_ABI } from "../constant";
import { useEffect, useState } from "react";

interface SurveyMeta {
  title: string;
  description: string;
  count: number;
  view: null;
  image: null;
}

export default function AllSurveys() {
  const [surveys, setSurveys] = useState<SurveyMeta[]>([]);

  const onChainLoader = async () => {
    const client = createPublicClient({
      chain: hardhat,
      transport: http(),
    });
    const surveyFactoryContract = getContract({
      address: SURVEY_FACTORY,
      abi: SURVEY_FACTORY_ABI,
      client,
    });
    const surveys = await surveyFactoryContract.read.getSurveys();
    const surveyMetadata = await Promise.all(
      surveys.map(async (surveyAddress) => {
        const surveyContract = getContract({
          address: surveyAddress,
          abi: SURVEY_ABI,
          client,
        });
        const title = await surveyContract.read.title();
        const description = await surveyContract.read.description();
        const answers = await surveyContract.read.getAnswers();
        return {
          title,
          description,
          count: answers.length,
          view: null,
          image: null,
        };
      })
    );
    return surveyMetadata;
  };

  useEffect(() => {
    const onChainData = async () => {
      const onchainSurveys = await onChainLoader();
      setSurveys(onchainSurveys);
    };
    onChainData();
  }, []);

  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-2xl font-extrabold">Live Surveys</h1>
        <span className="font-light">Join the surveys!</span>
      </div>
      {surveys.map((survey, index) => (
        <SurveyCard
          key={index}
          title={survey.title}
          description={survey.description}
          view={1600}
          count={58}
          image={"https://avatars.githubusercontent.com/u/81044362?v=4"}
        />
      ))}
    </div>
  )
}  // Query DB first and then query on chain data cause on chain data is more expensive and slower.
   // So we can query DB first and then query on chain data to get the latest data.
