import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import { createModal } from "@rabby-wallet/rabbykit";
import { createConfig, http } from "@wagmi/core";
import { hardhat, kairos } from "@wagmi/core/chains";
import { CHAIN } from "./features/survey/constant";

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'

import type { Route } from "./+types/root";
import React from "react";
import "./app.css";

import Navigation from "./components/navigation";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export const config = createConfig(
  /*
  getDefaultConfig({
    appName: "RabbyKit example",
    projectId: "58a22d2bc1c793fc31c117ad9ceba8d9",
    chains: [mainnet, arbitrum, bsc, optimism, polygon],
    transports: {
      [mainnet.id]: http(),
      [arbitrum.id]: http(),
      [bsc.id]: http(),
      [optimism.id]: http(),
      [polygon.id]: http(),
    },
  })
  */
  {
    chains: [CHAIN],
    transports: {
      [hardhat.id]: http(),
      [kairos.id]: http(),
    },
  }
);

export const rabbykit = createModal({
  wagmi: config,
});

const queryClient = new QueryClient()


export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  //const tsxElement = <h1 className="title">Hello</h1>
  //const tsElement = React.createElement("h1", { className: "title" }, "Hello");
  return (
    <div className="py-20 px-5 h-screen">
      {/* {tsxElement} */}
      {/* {tsElement} */}
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <Navigation />
          <Outlet />
        </QueryClientProvider>
      </WagmiProvider>
    </div>
  );  // will be returned to Layout, index.tsx will be rendered in the Outlet
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
