import { useGetWallet, getGetWalletQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowRight, ArrowDownToLine, QrCode, Copy } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function WalletPage() {
  const { toast } = useToast();
  const { data: wallet, isLoading } = useGetWallet({
    query: { queryKey: getGetWalletQueryKey() }
  });

  const copyAddress = () => {
    navigator.clipboard.writeText("0x7F4A...9B2C");
    toast({
      title: "Address copied",
      description: "Wallet address copied to clipboard."
    });
  };

  if (isLoading) {
    return (
      <div className="w-full h-[80vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!wallet) return null;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Multi-Currency Wallet</h1>
        <p className="text-muted-foreground mt-1">Manage your balances across supported fiat and stablecoin pairs.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Balances List */}
        <Card className="border-border shadow-sm">
          <CardHeader>
            <CardTitle>Your Balances</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center font-bold text-lg shadow-sm">
                  $
                </div>
                <div>
                  <div className="font-semibold text-lg">USD Balance</div>
                  <div className="text-sm text-muted-foreground">Digital Dollars</div>
                </div>
              </div>
              <div className="font-mono font-bold text-2xl">
                {wallet.balances.USD.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center font-bold text-lg shadow-sm">
                  €
                </div>
                <div>
                  <div className="font-semibold text-lg">EUR Balance</div>
                  <div className="text-sm text-muted-foreground">Digital Euros</div>
                </div>
              </div>
              <div className="font-mono font-bold text-xl">
                {wallet.balances.EUR.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center font-bold text-lg shadow-sm">
                  ₹
                </div>
                <div>
                  <div className="font-semibold text-lg">INR Balance</div>
                  <div className="text-sm text-muted-foreground">Digital Rupees</div>
                </div>
              </div>
              <div className="font-mono font-bold text-xl">
                {wallet.balances.INR.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {/* Receive Section */}
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ArrowDownToLine className="w-5 h-5 text-primary" /> Receive Payment
              </CardTitle>
              <CardDescription>Share your unique address to get paid.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div className="w-48 h-48 bg-white p-2 rounded-xl border border-border shadow-md mb-6 flex items-center justify-center relative">
                <QrCode className="w-40 h-40 text-black" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-primary text-white w-10 h-10 rounded-lg flex items-center justify-center font-bold shadow-lg border-2 border-white">
                    G
                  </div>
                </div>
              </div>
              
              <div className="w-full">
                <div className="text-xs font-medium text-muted-foreground uppercase mb-2">Global Routing Address</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 font-mono text-sm bg-background border border-border p-3 rounded-md truncate">
                    0x7F4A2c3B89D1eF67aC09bB2C4D3eF7A9B2C
                  </div>
                  <Button variant="secondary" size="icon" className="shrink-0" onClick={copyAddress}>
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="flex gap-4">
              <Link href="/send" className="flex-1">
                <Button className="w-full flex gap-2">
                  <ArrowRight className="w-4 h-4" /> Send Funds
                </Button>
              </Link>
              <Button variant="outline" className="flex-1" disabled>
                Withdraw to Bank
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
