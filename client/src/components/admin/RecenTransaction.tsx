import { Link } from "react-router-dom";

interface Transaction {
  id: string;
  customer: string;
  type: "Wallet Funding" | "Number Purchase" | "Refund";
  amount: number;
  date: string;
  status: "Successful" | "Pending" | "Failed";
}

interface RecentTransactionsProps {
  transactions?: Transaction[];
}

const defaultTransactions: Transaction[] = [
  {
    id: "TXN-1001",
    customer: "John Doe",
    type: "Number Purchase",
    amount: 5000,
    date: "Dec 19, 2026",
    status: "Successful",
  },
  {
    id: "TXN-1002",
    customer: "Sarah James",
    type: "Wallet Funding",
    amount: 10000,
    date: "Dec 19, 2026",
    status: "Successful",
  },
  {
    id: "TXN-1003",
    customer: "David Mark",
    type: "Number Purchase",
    amount: 2500,
    date: "Dec 19, 2026",
    status: "Pending",
  },
  {
    id: "TXN-1004",
    customer: "Mary John",
    type: "Refund",
    amount: 3000,
    date: "Dec 18, 2026",
    status: "Failed",
  },
];

const formatCurrency = (amount: number) => `₦${amount.toLocaleString("en-NG")}`;

export function RecentTransactions({
  transactions = defaultTransactions,
}: RecentTransactionsProps) {
  const statusStyles = {
    Successful: "bg-green-500/10 text-green-400",
    Pending: "bg-yellow-500/10 text-yellow-400",
    Failed: "bg-red-500/10 text-red-400",
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-border-dark bg-card-dark">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-dark p-5">
        <div>
          <h2 className="text-lg font-semibold text-primary">
            Recent Transactions
          </h2>

          <p className="text-sm text-secondary">Latest customer transactions</p>
        </div>

        <Link
          to="/admin/transactions"
          className="text-sm font-medium text-blue-400 transition hover:text-blue-300"
        >
          View All
        </Link>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[750px] text-left">
          <thead>
            <tr className="border-b border-border-dark text-xs uppercase text-secondary">
              <th className="px-5 py-4 font-medium">Transaction ID</th>

              <th className="px-5 py-4 font-medium">Customer</th>

              <th className="px-5 py-4 font-medium">Type</th>

              <th className="px-5 py-4 font-medium">Amount</th>

              <th className="px-5 py-4 font-medium">Date</th>

              <th className="px-5 py-4 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {transactions.length > 0 ? (
              transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b border-border-dark/70 transition hover:bg-bg-dark/50"
                >
                  <td className="px-5 py-4 text-sm font-medium text-primary">
                    {transaction.id}
                  </td>

                  <td className="px-5 py-4 text-sm text-secondary">
                    {transaction.customer}
                  </td>

                  <td className="px-5 py-4 text-sm text-secondary">
                    {transaction.type}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-primary">
                    {formatCurrency(transaction.amount)}
                  </td>

                  <td className="px-5 py-4 text-sm text-secondary">
                    {transaction.date}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[transaction.status]}`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-10 text-center text-sm text-secondary"
                >
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
