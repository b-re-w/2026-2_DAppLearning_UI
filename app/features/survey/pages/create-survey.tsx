import { useState } from "react";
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
import type { Route } from "./+types/create-survey";


export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  console.log(formData);
};

// [2, 3, 2]
export default function CreateSurvey() {
  const [options, setOptions] = useState([1, 2, 3]);

  return (
    <div className="flex w-full">
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>Create Survey</CardTitle>
          <CardDescription>
            Build and publish a new survey to collect reliable responses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form method="post">
            <label className="flex flex-col mb-2">
              <h1 className="font-bold">Title</h1>
              <Input type="text" name="title" />
            </label>
            <label className="flex flex-col mb-2">
              <h1 className="font-bold">Description</h1>
              <Input type="text" name="description" />
            </label>

            {options.map((n, i) => (
              <div key={i} className="my-4">
                <Input type="text" placeholder="Question" name="q" />
                <div className="ml-8">
                  {Array.from({ length: n }).map((_, j) => (
                    <Input
                      key={j}
                      type="text"
                      placeholder="Option"
                      name={i.toString()}
                    />
                  ))}
                </div>
              </div>
            ))}

            <Button type="submit">Create</Button>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
