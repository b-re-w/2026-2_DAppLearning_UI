import { SendIcon } from "lucide-react";
import { Form } from "react-router";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import MessageBubble from "../components/message-bubble";
import type { Route } from "./+types/survey";
import { useEffect } from "react";
import {
  useAccount,
  useReadContract,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { SURVEY_ABI } from "../constant";


export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  // [2, 1, 0, ...]
  const answers = Object.fromEntries(formData);
  console.log(Object.values(answers).map((str) => Number(str)));
};

interface Questions {
  question: string;
  options: string[];
}

// const questions: Questions[] = [
//   {
//     question: "블록체인을 처음 접하게 된 계기는 무엇인가요?",
//     options: ["투자", "수업·학업", "개발 프로젝트", "뉴스·커뮤니티", "지인 추천"],
//   },
//   {
//     question: "주로 사용하는 지갑은 무엇인가요?",
//     options: ["MetaMask", "Rabby", "Phantom", "하드웨어 지갑", "사용하지 않음"],
//   },
//   {
//     question: "가장 자주 사용하는 네트워크는?",
//     options: ["Ethereum", "Arbitrum", "Base", "Solana", "기타"],
//   },
//   {
//     question: "DApp을 사용할 때 가장 불편한 점은?",
//     options: ["가스비", "느린 처리 속도", "복잡한 지갑 연결", "보안 걱정"],
//   },
//   {
//     question: "가장 관심 있는 블록체인 분야는?",
//     options: ["DeFi", "NFT", "DAO", "게임", "인프라·레이어2"],
//   },
//   {
//     question: "스마트 컨트랙트 개발 경험은 어느 정도인가요?",
//     options: ["없음", "튜토리얼 수준", "테스트넷 배포", "메인넷 배포"],
//   },
//   {
//     question: "설문 참여 보상으로 가장 선호하는 것은?",
//     options: ["토큰", "NFT", "포인트", "보상 없이도 참여"],
//   },
//   {
//     question: "온체인 설문에서 가장 중요하다고 생각하는 것은?",
//     options: ["익명성", "결과의 투명성", "보상의 공정성", "참여의 간편함"],
//   },
// ];


export default function Survey({ params }: Route.ComponentProps) {
  const { data: questions } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "getQuestions",
    args: [],
  });
  const { data: title } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "title",
    args: [],
  });
  const { data: description } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "description",
    args: [],
  });
  const { writeContract, data: hash } = useWriteContract();
  const { address } = useAccount();

  const { data: answers, refetch: refetchAnswers } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "getAnswers",
    args: [],
  });
  const isAnswered =
    answers?.some(
      (a) => a.respondent.toLowerCase() === address?.toLowerCase()
    ) ?? false;

  const { data: target } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "targetNumber",
    args: [],
  });

  const countAnswers = () => {
    return questions?.map((q, i) => {
      const count = Array.from({ length: q.options.length }).fill(
        0
      ) as number[];
      answers?.map((answer) => count[answer.answers[i]]++);
      return count.map((n) => (n / Number(target)) * 100);
    });
  };
  const counts = countAnswers() || [];

  const { isSuccess } = useWaitForTransactionReceipt({ hash });
  useEffect(() => {
    if (isSuccess) refetchAnswers();
  }, [isSuccess]);

  const submitAnswer = (e: React.FormEvent<HTMLFormElement>) => {
    if (!address) {
      alert("Please connect wallet before submiting answer");
      return;
    }
    const formData = new FormData(e.currentTarget);
    const answers: number[] = [];
    for (const value of formData.values()) {
      answers.push(Number(value));
    }
    writeContract({
      address: params.surveyId as `0x${string}`,
      abi: SURVEY_ABI,
      functionName: "submitAnswer",
      args: [
        {
          respondent: address,
          answers,
        },
      ],
    });
  };

  return (
    <div className="grid grid-cols-3 w-full gap-3">
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle className="font-extrabold text-3xl">
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        {isAnswered ? (
          <CardContent className="overflow-y-auto grow basis-0 min-h-0">
            <h1 className="font-semibold text-xl pb-4">Survey Progress</h1>
            <div className="gap-5 grid grid-cols-2">
              {questions?.map((q, i) => (
                <div key={i} className="flex flex-col">
                  <h1 className="font-bold pb-2">{q.question}</h1>
                  <div className="flex flex-col gap-2">
                    {q.options.map((o, j) => (
                      <div key={j} className="flex flex-row justify-center items-center relative">
                        <div className="left-2 absolute text-xs font-semibold">
                          {o}
                        </div>
                        <div className="w-full bg-muted h-5 rounded-full overflow-hidden">
                          <div
                            className="bg-[#88a49c] h-5 rounded-full"
                            style={{ width: `${counts[i][j]}%` }}
                          ></div>
                        </div>
                        <div className="right-2 absolute text-xs font-semibold">
                          {Math.round(counts[i][j])}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        ) : (
          <CardContent className="overflow-y-auto grow basis-0 min-h-0">
            <Form onSubmit={submitAnswer} className="flex flex-col min-h-full">
              <div className="grid grid-cols-2 pb-5">
                {questions?.map((q, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="mt-5 mb-1">{q.question}</span>
                    {q.options.map((o, j) => (
                      <label key={j} className="flex items-center gap-1">
                        <Input
                          type="radio"
                          name={i.toString()}
                          value={j.toString()}
                          className="hidden peer"
                        ></Input>
                        <span
                          className="w-4 h-4 rounded-full border-2 peer-checked:bg-primary"
                        ></span>
                        <span className="font-semibold">{o}</span>
                      </label>
                    ))}
                  </div>
                ))}
              </div>
              <Button type="submit" className="w-full mt-auto sticky bottom-0">
                Submit
              </Button>
            </Form>
          </CardContent>
        )}
      </Card>
      <Card className="col-span-1 flex flex-col">
        <CardHeader>
          <CardTitle>Live Chat</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-5 overflow-y-auto h-[70vh]">
          {Array.from({ length: 20 }).map((_, i) => (
            <MessageBubble key={i} sender={i % 2 == 0} />
          ))}
        </CardContent>
        <CardFooter className="w-full">
          <Form className="flex flex-row items-center relative w-full">
            <input
              type="text"
              placeholder="type a message..."
              className="border-1 w-full h-8 rounded-2xl px-2 text-xs"
            />
            <Button
              className="flex flex-row justify-center items-center w-6 h-6 absolute right-2"
            >
              <SendIcon />
            </Button>
          </Form>
        </CardFooter>
      </Card>
    </div>
  );
}
