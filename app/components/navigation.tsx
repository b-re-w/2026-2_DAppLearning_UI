import { Link } from "react-router";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "./ui/navigation-menu";
import WalletButton from "./wallet-button";

// - Navigation
//   - Dashboard
//   - Survey
//     - All Surveys
//     - Create Survey
//   - Archive
//     - Finished Surveys
//   - Profile
//     - My Surveys
//     - My Responses

// - Wallet Connector Kits
//   - RainbowKit
//   - AppKit
//   - RabbyKit
//   - Wagmi (Commonly used)
//   - ...

export default function Navigation() {
  return (
  <nav className="fixed top-0 right-0 left-0">
    <div className="flex w-screen items-center justify-between py-5 px-5">
      <Link to="/" className="text-lg font-bold">DESTAT</Link>

      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Link to="/">
                Dashboard
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Survey</NavigationMenuTrigger>
            <NavigationMenuContent className="p-2">
              <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                <li className="row-span-2">
                  <NavigationMenuLink asChild className="from-muted/50 to-muted flex h-full w-full flex-col items-start justify-center rounded-md bg-linear-to-b no-underline outline-hidden select-none">
                    <Link to="/">
                      <div className="text-lg font-medium">Survey</div>
                      <p className="text-muted-foreground text-sm leading-tight">
                        Easily collect reliable and trustworthy survey results from your participants
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink asChild className="flex-col items-start gap-1">
                    <Link to="/survey/all">
                      <div className="text-sm leading-none font-medium">
                        All surveys
                      </div>
                      <p className="text-muted-foreground line-clamp-2 text-sm leading-tight">
                        Explore all existing ones and join the survey to get the reward.
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink asChild className="flex-col items-start gap-1">
                    <Link to="/survey/create">
                      <div className="text-sm leading-none font-medium">
                        Create survey
                      </div>
                      <p className="text-muted-foreground line-clamp-2 text-sm leading-tight">
                        Distribute rewards as you wish to obtain reliable results.
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Archive</NavigationMenuTrigger>
            <NavigationMenuContent className="p-2">
              <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                <li className="row-span-2">
                  <NavigationMenuLink asChild className="from-muted/50 to-muted flex h-full w-full flex-col items-start justify-center rounded-md bg-linear-to-b no-underline outline-hidden select-none">
                    <Link to="/">
                      <div className="text-lg font-medium">Archive</div>
                      <p className="text-muted-foreground text-sm leading-tight">
                        Access finished or past surveys for reference.
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink asChild className="flex-col items-start gap-1">
                    <Link to="/archive/finished">
                      <div className="text-sm leading-none font-medium">
                        Finished surveys
                      </div>
                      <p className="text-muted-foreground line-clamp-2 text-sm leading-tight">
                        Browse the top trending surveys from previous periods.
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Profile</NavigationMenuTrigger>
            <NavigationMenuContent className="p-2">
              <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                <li className="row-span-2">
                  <NavigationMenuLink asChild className="from-muted/50 to-muted flex h-full w-full flex-col items-start justify-center rounded-md bg-linear-to-b no-underline outline-hidden select-none">
                    <Link to="/">
                      <div className="text-lg font-medium">Profile</div>
                      <p className="text-muted-foreground text-sm leading-tight">
                        Manage the surveys you created and the responses you submitted.
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink asChild className="flex-col items-start gap-1">
                    <Link to="/profile/surveys">
                      <div className="text-sm leading-none font-medium">
                        My surveys
                      </div>
                      <p className="text-muted-foreground line-clamp-2 text-sm leading-tight">
                        Check the surveys you created and track their progress.
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink asChild className="flex-col items-start gap-1">
                    <Link to="/profile/responses">
                      <div className="text-sm leading-none font-medium">
                        My responses
                      </div>
                      <p className="text-muted-foreground line-clamp-2 text-sm leading-tight">
                        Review the surveys you joined and the rewards you earned.
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <WalletButton />
    </div>
  </nav>
  )
}
