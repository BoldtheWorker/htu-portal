import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { CreditCard, Receipt, AlertTriangle, CheckCircle, Download } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Financial = () => {
  const transactions = [
    { id: "TXN-2024-001", date: "Nov 15, 2024", description: "Tuition Fee - Fall 2024", amount: -2500, status: "paid" },
    { id: "TXN-2024-002", date: "Nov 10, 2024", description: "Scholarship Credit", amount: 1000, status: "credit" },
    { id: "TXN-2024-003", date: "Oct 20, 2024", description: "Lab Fee - CS302", amount: -150, status: "paid" },
    { id: "TXN-2024-004", date: "Oct 1, 2024", description: "Registration Fee - Fall 2024", amount: -200, status: "paid" },
    { id: "TXN-2024-005", date: "Sep 15, 2024", description: "Library Late Fee", amount: -25, status: "pending" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Financial Overview</h1>
            <p className="text-muted-foreground">Manage your tuition and payments</p>
          </div>
          <Button className="gap-2">
            <CreditCard size={18} />
            Make Payment
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            title="Current Balance"
            value="$1,875"
            subtitle="Due by Dec 15, 2024"
            icon={Receipt}
            variant="default"
          />
          <StatCard
            title="Total Paid"
            value="$2,850"
            subtitle="This semester"
            icon={CheckCircle}
            variant="success"
          />
          <StatCard
            title="Scholarship"
            value="$1,000"
            subtitle="Merit-based award"
            icon={CreditCard}
            variant="accent"
          />
        </div>

        {/* Payment Alert */}
        <div className="bg-warning/10 border border-warning/30 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="text-warning shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="font-medium text-foreground">Payment Due Soon</h3>
            <p className="text-sm text-muted-foreground">
              You have an outstanding balance of $1,875.00 due by December 15, 2024. 
              Late payments may result in registration holds.
            </p>
          </div>
        </div>

        {/* Transaction History */}
        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Transaction History</h2>
            <Button variant="outline" size="sm" className="gap-2">
              <Download size={16} />
              Export
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-muted-foreground border-b border-border">
                  <th className="pb-3 font-medium">Transaction ID</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Description</th>
                  <th className="pb-3 font-medium text-right">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn) => (
                  <tr key={txn.id} className="border-b border-border/50 last:border-0">
                    <td className="py-4 text-sm text-muted-foreground font-mono">{txn.id}</td>
                    <td className="py-4 text-sm text-muted-foreground">{txn.date}</td>
                    <td className="py-4 font-medium text-foreground">{txn.description}</td>
                    <td className={cn(
                      "py-4 text-right font-semibold",
                      txn.amount > 0 ? "text-success" : "text-foreground"
                    )}>
                      {txn.amount > 0 ? "+" : ""}{txn.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                    </td>
                    <td className="py-4">
                      <span className={cn(
                        "px-2.5 py-1 rounded-full text-xs font-medium",
                        txn.status === "paid" && "bg-success/10 text-success",
                        txn.status === "pending" && "bg-warning/10 text-warning",
                        txn.status === "credit" && "bg-info/10 text-info"
                      )}>
                        {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Financial;
