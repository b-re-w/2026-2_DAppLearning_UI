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
import { Button } from "./ui/button";
import { rabbykit } from "~/root";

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
            <NavigationMenuContent>
              <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                <li className="row-span-2">
                  <NavigationMenuLink asChild className="from-muted/50 to-muted flex h-full w-full flex-col justify-center rounded-md bg-linear-to-b no-underline outline-hidden select-none">
                    <Link to="/">
                      <div className="text-lg font-medium">shadcn/ui</div>
                      <p className="text-muted-foreground text-sm leading-tight">
                        Beautifully designed components built with Radix UI and Tailwind CSS.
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
                        List all surveys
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
                        Create survey
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Archive</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                <li className="row-span-2">
                  <NavigationMenuLink asChild className="from-muted/50 to-muted flex h-full w-full flex-col justify-center rounded-md bg-linear-to-b no-underline outline-hidden select-none">
                    <Link to="/">
                      <div className="text-lg font-medium">shadcn/ui</div>
                      <p className="text-muted-foreground text-sm leading-tight">
                        Beautifully designed components built with Radix UI and Tailwind CSS.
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
                        Finished surveys
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Profile</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                <li className="row-span-2">
                  <NavigationMenuLink asChild className="from-muted/50 to-muted flex h-full w-full flex-col justify-center rounded-md bg-linear-to-b no-underline outline-hidden select-none">
                    <Link to="/">
                      <div className="text-lg font-medium">shadcn/ui</div>
                      <p className="text-muted-foreground text-sm leading-tight">
                        Beautifully designed components built with Radix UI and Tailwind CSS.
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
                        My surveys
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
                        My responses
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <Button onClick={ () => { rabbykit.open()} }>Connect</Button>
    </div>
  </nav>
  )
}
