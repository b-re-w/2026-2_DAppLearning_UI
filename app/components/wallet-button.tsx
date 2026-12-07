import { useAccount, useDisconnect } from "wagmi";
import { rabbykit } from "~/root";
import { Button } from "./ui/button";


export default function WalletButton() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  console.log(isConnected);

  return (
    <Button
      onClick={() => {
        rabbykit.open();
      }}
    >
      {isConnected ? (
        <Button onClick={() => disconnect()}>Disconnect</Button>
      ) : (
        "Connect"
      )}
    </Button>
  );
}
