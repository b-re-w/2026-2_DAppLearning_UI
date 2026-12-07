import { useAccount } from "wagmi";
import { rabbykit } from "~/root";
import { Button } from "./ui/button";


export default function WalletButton() {
  return (
    <Button
      onClick={() => {
        rabbykit.open();
      }}
    >
      Connect
    </Button>
  );
}
