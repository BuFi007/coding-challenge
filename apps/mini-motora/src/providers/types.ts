import type { AccountType } from "../utils/account";
// Fallback minimal types for local typechecking without workers types
type KVNamespace = any;
type RequestInfo<T = unknown, C = unknown> = any;
type RequestInit<T = unknown> = any;
type CfProperties<T = unknown> = any;
type Response = any;

export type Providers = "pluggy";

export type ProviderParams = {
  provider: Providers;
  kv: KVNamespace;
  fetcher?: {
    fetch: (
      input: RequestInfo<unknown, CfProperties<unknown>>,
      init?: RequestInit<CfProperties<unknown>>
    ) => Promise<Response>;
  } | null;
  envs: {
    PLUGGY_CLIENT_ID: string;
    PLUGGY_SECRET: string;
    BACKEND_URL: string;
  };
};

export type Transaction = {
  id: string;
  amount: number;
  currency: string;
  date: string;
  status: "posted" | "pending";
  balance: number | null;
  category: string | null;
  method: string;
  name: string;
  description: string | null;
  currency_rate: number | null;
  currency_source: string | null;
};

export type Institution = {
  id: string;
  name: string;
  logo: string | null;
  provider: Providers;
};

export type Account = {
  id: string;
  name: string;
  currency: string;
  type: AccountType;
  institution: Institution;
  balance: Balance;
};

export type ConnectionStatus = {
  status: "connected" | "disconnected";
};

export type Balance = {
  amount: number;
  currency: string;
};

export type GetTransactionsRequest = {
  accountId: string;
  latest?: boolean;
  accountType: AccountType;
};

export type GetAccountsRequest = {
  id?: string; //  Pluggy
};

export type GetAccountBalanceRequest = {
  accountId: string;
};

export type GetAccountBalanceResponse = {
  currency: string;
  amount: number;
};

export type DeleteAccountsRequest = {
  accountId?: string;
};

export type GetConnectionStatusRequest = {
  id?: string;
};

export type GetTransactionsResponse = Transaction[];

export type GetAccountsResponse = Account[];

export type GetInstitutionsResponse = {
  id: string;
  name: string;
  logo: string | null;
  provider: Providers;
}[];

export type GetInstitutionsRequest = {
  countryCode?: string;
};

export type CreatePixTransferRequest = {
  fromAccountId: string;
  toAccountId: string;
  amount: number;
};

export type HealthCheckResponse = {
  healthy: boolean;
};

export type GetHealthCheckResponse = {
  pluggy: HealthCheckResponse;
};

export type GetConnectionStatusResponse = ConnectionStatus;

export type DeleteConnectionRequest = {
  id: string;
};
