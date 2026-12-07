import { useEffect, useState } from "react";
import { Form } from "react-router";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import {
  useAccount,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { SURVEY_FACTORY, SURVEY_FACTORY_ABI } from "../constant";
import { decodeEventLog, parseEther } from "viem";
import type { Route } from "./+types/create-survey";
import { supabase } from "~/postgres/supabase-client";


//// Backend cannot access to browser's metamask so we cannot use action to handle form submission.
//export const action = async ({ request }: Route.ActionArgs) => {
//  const formData = await request.formData();
//  console.log(formData);
//};
export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  const metadata = JSON.parse(formData.get("metadata") as string);
  const imageFile = formData.get("image") as File;

  const { data, error } = await supabase.storage
    .from("images")
    .upload(metadata.id, imageFile);
  if (!error) {
    const publicUrl = await supabase.storage
      .from("images")
      .getPublicUrl(data.path);
    await supabase.from("survey").insert({
      id: metadata.id,
      title: metadata.title,
      description: metadata.description,
      target_number: metadata.targetNumber,
      reward_amount: metadata.rewardAmount,
      image: publicUrl.data.publicUrl,
      questions: metadata.questions,
      owner: metadata.owner,
    });
  }
};

// [2, 3, 2]
export default function CreateSurvey() {
  const [options, setOptions] = useState([1]);
  const [image, setImage] = useState("");
  const [formImage, setFormImage] = useState<File>();
  const { writeContract, data: hash } = useWriteContract();
  const { data: receipt, isFetched } = useWaitForTransactionReceipt({
    hash,
  });
  const [surveyMeta, setSurveyMeta] = useState({});
  const { address } = useAccount();

  const uploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const addQuestion = () => {
    setOptions([...options, 1]);
  };
  const deleteQuestion = () => {
    if (options.length <= 1) return;
    setOptions(options.slice(0, options.length - 1));
  };
  const addOption = (i: number) => {
    setOptions(options.map((o, j) => (i == j ? o + 1 : o)));
  };
  const deleteOption = (i: number) => {
    if (options[i] <= 1) return;
    setOptions(options.map((o, j) => (i == j ? o - 1 : o)));
  };

  interface Question {
    question: string;
    options: string[];
  }
  const createSurvey = async (e: React.FormEvent<HTMLFormElement>) => {
    const formData = new FormData(e.currentTarget);
    const questionsData = formData.getAll("q") as string[];
    const questions = questionsData.map((q, i) => {
      const options = formData.getAll(i.toString()) as string[];
      return {
        question: q,
        options,
      } as const;
    });

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const targetNumber = formData.get("target") as string;
    const poolSize = formData.get("pool") as string;
    const formImg = formData.get("image") as File;
    setFormImage(formImg);
    writeContract({
      address: SURVEY_FACTORY,
      abi: SURVEY_FACTORY_ABI,
      functionName: "createSurvey",
      args: [
        {
          title,
          description,
          targetNumber: BigInt(targetNumber),
          questions,
        },
      ],
      value: parseEther(poolSize),
    });
    setSurveyMeta({
      title,
      description,
      targetNumber,
      rewardAmount: Number(poolSize) / Number(targetNumber),
      questions,
      owner: address,
    });
  };

  useEffect(() => {
    if (!isFetched || !receipt || !formImage) return;
    const callAction = async () => {
      let contractAddress;
      for (const log of receipt?.logs) {
        const event = decodeEventLog({
          abi: SURVEY_FACTORY_ABI,
          data: log.data,
          topics: log.topics,
        });
        if (event.eventName === "SurveyCreated") {
          contractAddress = event.args.surveyAddress;
        }
      }
      const formData = new FormData();
      const newSurveyMeta = {
        ...surveyMeta,
        id: contractAddress,
      };
      formData.append("metadata", JSON.stringify(newSurveyMeta));
      formData.append("image", formImage);
      await fetch("/survey/create", {
        method: "post",
        body: formData,
      });
    };
    callAction();
  }, [receipt]);

  return (
    <div className="flex justify-center w-full">
      <Card className="w-full max-w-xl mb-5">
        <CardHeader>
          <CardTitle>Create Survey</CardTitle>
          <CardDescription>
            Build and publish a new survey to collect reliable responses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form onSubmit={(e) => createSurvey(e)} encType="multipart/form-data">
            <label className="flex flex-col mb-4">
              <h1 className="font-bold mb-2">Title</h1>
              <Input type="text" name="title" />
            </label>

            <label className="flex flex-col mb-4">
              <h1 className="font-bold mb-2">Description</h1>
              <Input type="text" name="description" />
            </label>

            <label className="flex flex-col mb-4">
              <h1 className="font-bold mb-2">Target Number</h1>
              <Input type="number" name="target" />
            </label>

            <label className="flex flex-col mb-4">
              <h1 className="font-bold mb-2">Reward Pool Size</h1>
              <Input type="number" name="pool" placeholder="ex) 50(ETH)" />
            </label>

            <h1 className="font-bold mb-2">Questions</h1>
            {options.map((n, i) => (
              <div key={i} className="mb-4">
                <Input type="text" placeholder="Question" name="q" className="not-placeholder-shown:bg-muted"/>
                <div>
                  {Array.from({ length: n }).map((_, j) => (
                    <div key={j} className="flex items-center">
                      {j == n - 1 && j != 0 ? (
                        <Button
                          type="button"
                          onClick={() => deleteOption(i)}
                          variant="destructive"
                          className="h-8 w-8 rounded-full mr-1"
                        >
                          -
                        </Button>
                      ) : (
                        <div className="h-8 w-8 rounded-full mr-1.5"></div>
                      )}
                      <Input
                        type="text"
                        placeholder="Option"
                        name={i.toString()}
                      />
                      {j == n - 1 && (
                        <Button
                          type="button"
                          onClick={() => addOption(i)}
                          className="h-8 w-8 rounded-full ml-1 bg-muted text-foreground"
                        >
                          +
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex justify-center items-center mb-4">
              <Button
                type="button"
                onClick={() => deleteQuestion()}
                variant="destructive"
                className="h-8 w-8 rounded-full mr-1"
              >
                -
              </Button>
              <Button
                type="button"
                onClick={() => addQuestion()}
                className="h-8 w-8 rounded-full mr-1 bg-muted text-foreground"
              >
                +
              </Button>
            </div>

            <h1 className="font-bold mb-2">Upload File</h1>
            <Card className="mb-5">
              <CardContent>
                <div className="flex justify-center items-center relative">
                  {image ? (
                    <div className="flex justify-center items-center w-[300px] h-[300px] border-2 rounded-2xl">
                      <img src={image} className="rounded-2xl object-cover w-[300px] h-[300px]" />
                    </div>
                  ) : (
                    <div className="flex justify-center items-center w-[300px] h-[300px] border-2 rounded-2xl">
                      +
                    </div>
                  )}
                  <label className="absolute w-[300px] h-[300px] top-0">
                    <Input
                      type="file"
                      className="hidden"
                      name="image"
                      onChange={uploadFile}
                    />
                  </label>
                </div>
              </CardContent>
            </Card>
            <Button type="submit" className="w-full">
              Create
            </Button>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
