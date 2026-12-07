import { Link } from "react-router"
import { Button } from "~/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card"


export default function SurveyCard() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Sample Survey</CardTitle>
          <CardDescription className="line-clamp-2 min-h-10">
            This is a sample survey. Let's join to get Rewards 
            This is a sample survey. Let's join to get Rewards
            This is a sample survey. Let's join to get Rewards
            This is a sample survey. Let's join to get Rewards
          </CardDescription>
        </CardHeader>
        <CardContent>
          <img src={"https://avatars.githubusercontent.com/u/81044362?v=4"} />
        </CardContent>
        <CardFooter>
          <Button>
            <Link to="/survey/surveyId">Join</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
