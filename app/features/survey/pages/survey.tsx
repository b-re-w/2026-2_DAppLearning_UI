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
import MessageBubble from "../components/message-bubble";


export default function Survey() {
  return (
    <div className="grid grid-cols-3 w-screen gap-3">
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
      <Card className="col-span-2 h-fit">
        <CardHeader>
          <CardTitle>Sample Survey</CardTitle>
          <CardDescription>
            This is a sample survey. Let's join to get Rewards
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </Card>
    </div>
  );
}
