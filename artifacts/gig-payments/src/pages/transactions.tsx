import { useListTransactions, getListTransactionsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Loader2, ArrowUpRight, ArrowDownLeft, Clock } from "lucide-react";
import { format } from "date-fns";

export default function Transactions() {
  const { data: transactions, isLoading } = useListTransactions({
    query: { queryKey: getListTransactionsQueryKey() }
  });

  const shortenAddress = (addr: string) => {
    if (!addr) return "";
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  if (isLoading) {
    return (
      <div className="w-full h-[80vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
        <p className="text-muted-foreground mt-1">Immutable record of all your incoming and outgoing payments.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>History</CardTitle>
        </CardHeader>
        <CardContent>
          {transactions && transactions.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Address</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead className="text-right">Converted</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((tx) => {
                    const isOutgoing = tx.amount > 0; // Simplified logic, assuming we sent it if amount is positive for demo
                    return (
                      <TableRow key={tx.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`p-2 rounded-full ${isOutgoing ? 'bg-primary/10 text-primary' : 'bg-emerald-500/10 text-emerald-500'}`}>
                              {isOutgoing ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                            </div>
                            <span className="font-medium">{isOutgoing ? 'Send' : 'Receive'}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-mono text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                            {shortenAddress(isOutgoing ? tx.toAddress : tx.fromAddress)}
                          </span>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {format(new Date(tx.timestamp), "MMM d, yyyy HH:mm")}
                        </TableCell>
                        <TableCell>
                          {tx.status === 'completed' && <Badge variant="default" className="bg-emerald-500/20 text-emerald-500 hover:bg-emerald-500/20 border-none">Completed</Badge>}
                          {tx.status === 'pending' && <Badge variant="secondary" className="bg-amber-500/20 text-amber-500 hover:bg-amber-500/20 border-none"><Clock className="w-3 h-3 mr-1"/> Pending</Badge>}
                          {tx.status === 'failed' && <Badge variant="destructive" className="bg-destructive/20 text-destructive hover:bg-destructive/20 border-none">Failed</Badge>}
                        </TableCell>
                        <TableCell className="font-medium">
                          {tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })} {tx.currency}
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground">
                          {tx.convertedAmount ? (
                            <>{tx.convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })} {tx.convertedCurrency}</>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No transactions found.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
