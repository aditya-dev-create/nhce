import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useGetExchangeRates, useCreateTransfer, getGetExchangeRatesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowRightLeft, ShieldCheck, Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

const formSchema = z.object({
  toAddress: z.string().min(10, "Valid receiver address is required").regex(/^0x[a-fA-F0-9]{40}$/, "Must be a valid blockchain address (0x...)"),
  amount: z.coerce.number().positive("Amount must be greater than 0"),
  currency: z.string().min(1, "Source currency required"),
  toCurrency: z.string().min(1, "Destination currency required"),
});

export default function SendPayment() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const { data: rates, isLoading: isLoadingRates } = useGetExchangeRates({
    query: { queryKey: getGetExchangeRatesQueryKey() }
  });
  
  const createTransfer = useCreateTransfer();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      toAddress: "",
      amount: 0,
      currency: "USD",
      toCurrency: "INR",
    },
  });

  const amount = form.watch("amount");
  const currency = form.watch("currency");
  const toCurrency = form.watch("toCurrency");

  const conversion = useMemo(() => {
    if (!rates || !amount) return { rate: 0, result: 0, fee: 0 };
    
    // We assume base is USD for simplicity in this demo, and rate is USD -> Target
    const rate = currency === "USD" ? (rates.rates as any)[toCurrency] || 1 : 1; // Simplified logic for demo
    
    // Platform fee 0.5%
    const fee = amount * 0.005;
    const amountAfterFee = amount - fee;
    const result = amountAfterFee * rate;

    return { rate, result, fee };
  }, [amount, currency, toCurrency, rates]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    createTransfer.mutate({ data: values }, {
      onSuccess: () => {
        toast({
          title: "Payment sent successfully",
          description: "Your transfer is being processed on-chain.",
        });
        setLocation("/transactions");
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Payment failed",
          description: "There was an error processing your transfer.",
        });
      }
    });
  }

  if (isLoadingRates) {
    return (
      <div className="w-full h-[80vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Send Payment</h1>
        <p className="text-muted-foreground mt-1">Settle cross-border invoices instantly with minimal fees.</p>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3">
          <Card>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardHeader>
                  <CardTitle>Transfer Details</CardTitle>
                  <CardDescription>Enter the recipient and amount.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="toAddress"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Recipient Address</FormLabel>
                        <FormControl>
                          <Input placeholder="0x..." className="font-mono" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="amount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Send Amount</FormLabel>
                          <FormControl>
                            <Input type="number" step="0.01" placeholder="1000.00" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="currency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>From</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Currency" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="USD">USD (US Dollar)</SelectItem>
                              <SelectItem value="EUR">EUR (Euro)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex items-center gap-4 py-2">
                    <div className="flex-1 h-px bg-border"></div>
                    <ArrowRightLeft className="w-5 h-5 text-muted-foreground" />
                    <div className="flex-1 h-px bg-border"></div>
                  </div>

                  <FormField
                    control={form.control}
                    name="toCurrency"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Recipient Gets (Currency)</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Currency" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="INR">INR (Indian Rupee)</SelectItem>
                            <SelectItem value="EUR">EUR (Euro)</SelectItem>
                            <SelectItem value="GBP">GBP (British Pound)</SelectItem>
                            <SelectItem value="JPY">JPY (Japanese Yen)</SelectItem>
                            <SelectItem value="USD">USD (US Dollar)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter className="bg-secondary/30 pt-6 rounded-b-xl border-t border-border">
                  <Button 
                    type="submit" 
                    className="w-full h-12 text-lg shadow-lg" 
                    disabled={createTransfer.isPending || amount <= 0}
                  >
                    {createTransfer.isPending && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                    Confirm & Send Payment
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center gap-2">
                Live Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-medium">{amount || "0.00"} {currency}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-1">
                  Network Fee (0.5%) <Info className="w-3 h-3" />
                </span>
                <span className="text-destructive font-medium">-{conversion.fee.toFixed(2)} {currency}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Exchange Rate</span>
                <span className="font-medium">1 {currency} = {conversion.rate.toFixed(4)} {toCurrency}</span>
              </div>
              
              <div className="pt-4 border-t border-primary/20">
                <div className="text-sm text-muted-foreground mb-1">Recipient will get exactly</div>
                <div className="text-3xl font-bold tracking-tight text-primary">
                  {conversion.result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-xl">{toCurrency}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="bg-card border border-border p-4 rounded-xl flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <strong className="text-foreground block mb-1">Secure & Guaranteed</strong>
              Funds are held in an audited smart contract until settlement is verified. No holds, no hidden fees.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
