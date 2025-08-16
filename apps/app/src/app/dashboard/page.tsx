"use client";
import { useState } from "react";
import { Button } from "@bu-challenge/ui/button";
import { Input } from "@bu-challenge/ui/input";
import { Card } from "@bu-challenge/ui/card";

type Tx = {
  id: string;
  name: string;
  description: string | null;
  amount: number;
  currency: string;
  date: string;
  status: string;
  category: string | null;
};

export default function DashboardPage() {
  const [fromAccountId, setFromAccountId] = useState("");
  const [toAccountId, setToAccountId] = useState("");
  const [amount, setAmount] = useState("");
  const [txs, setTxs] = useState<Tx[]>([]);
  const [loading, setLoading] = useState(false);
  const [connectToken, setConnectToken] = useState<string | null>(null);

  async function fetchTransactions() {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/pluggy/transactions?provider=pluggy&accountId=${encodeURIComponent(
          fromAccountId
        )}&accountType=depository&latest=true`
      );
      const data = await res.json();
      setTxs(data?.data ?? []);
    } finally {
      setLoading(false);
    }
  }

  async function triggerPix() {
    setLoading(true);
    try {
      const res = await fetch(`/api/pluggy/pix-transfer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fromAccountId,
          toAccountId,
          amount: Number(amount),
        }),
      });
      const data = await res.json();
      alert(`PIX transfer: ${data?.status ?? "unknown"}`);
    } finally {
      setLoading(false);
    }
  }

  async function initPluggyConnectToken() {
    setLoading(true);
    try {
      const res = await fetch("/api/pluggy/link-token", { method: "POST" });
      const data = await res.json();
      setConnectToken(data?.data?.access_token ?? null);
      if (!data?.data?.access_token)
        alert("Failed to get Pluggy connect token");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="p-8 space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <Card className="p-4 space-y-3">
        <h2 className="font-medium">Connect a Bank (Pluggy)</h2>
        <div className="flex gap-2">
          <Button onClick={initPluggyConnectToken} disabled={loading}>
            Get Connect Token
          </Button>
          {connectToken ? (
            <span className="text-sm text-muted-foreground">
              Token ready. Mount Pluggy Connect widget with this token.
            </span>
          ) : null}
        </div>
      </Card>

      <Card className="p-4 space-y-3">
        <h2 className="font-medium">PIX Transfer</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Input
            placeholder="From Account ID"
            value={fromAccountId}
            onChange={(e) => setFromAccountId(e.target.value)}
          />
          <Input
            placeholder="To Account ID or PIX key"
            value={toAccountId}
            onChange={(e) => setToAccountId(e.target.value)}
          />
          <Input
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button onClick={triggerPix} disabled={loading}>
            Send PIX
          </Button>
          <Button
            variant="secondary"
            onClick={fetchTransactions}
            disabled={loading}
          >
            Refresh Transactions
          </Button>
        </div>
      </Card>

      <Card className="p-4">
        <h2 className="font-medium mb-2">Enriched Transactions</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left">
                <th className="p-2">Date</th>
                <th className="p-2">Name</th>
                <th className="p-2">Description</th>
                <th className="p-2">Amount</th>
                <th className="p-2">Category</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {txs.map((tx) => (
                <tr key={tx.id} className="border-t">
                  <td className="p-2 whitespace-nowrap">{tx.date}</td>
                  <td className="p-2">{tx.name}</td>
                  <td className="p-2">{tx.description}</td>
                  <td className="p-2">
                    {tx.amount} {tx.currency}
                  </td>
                  <td className="p-2">{tx.category ?? "-"}</td>
                  <td className="p-2">{tx.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </main>
  );
}
