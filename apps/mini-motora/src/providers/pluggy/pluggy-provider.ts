import type { Provider } from "../interface";
import type {
  DeleteAccountsRequest,
  DeleteConnectionRequest,
  GetAccountBalanceRequest,
  GetAccountsRequest,
  GetConnectionStatusRequest,
  GetInstitutionsRequest,
  GetTransactionsRequest,
  ProviderParams,
} from "../types";
import type { Connector } from "pluggy-sdk";
import { PluggyApi } from "./pluggy-api";
import {
  transformAccount,
  transformBalance,
  transformInstitution,
  transformTransaction,
} from "./transform";

export class PluggyProvider implements Provider {
  #api: PluggyApi;

  constructor(params: Omit<ProviderParams, "provider">) {
    this.#api = new PluggyApi(params);
  }

  async getTransactions({ accountId, latest }: GetTransactionsRequest) {
    if (!accountId) {
      throw Error("accountId is missing");
    }

    const itemId = accountId.split("_")[0];
    if (!itemId) {
      throw Error("Invalid accountId format - missing itemId");
    }

    const response = await this.#api.getTransactions({
      accountId,
      itemId,
      latest,
    });

    const transactions = Array.isArray(response)
      ? response
      : response?.results || [];
    return transactions.map(transformTransaction);
  }

  async getHealthCheck() {
    return this.#api.getHealthCheck();
  }

  async getAccounts({ id, institutionId }: GetAccountsRequest) {
    if (!id || !institutionId) {
      throw Error("id or institutionId is missing");
    }

    const response = await this.#api.getAccounts({
      id,
      institutionId,
    });

    return (response ?? []).map(transformAccount);
  }

  async getAccountBalance({ accountId }: GetAccountBalanceRequest) {
    if (!accountId) {
      throw Error("accountId is missing");
    }

    const itemId = accountId.split("_")[0];
    if (!itemId) {
      throw Error("Invalid accountId format - missing itemId");
    }

    const response = await this.#api.getAccountBalance(accountId, itemId);

    if (!response) {
      throw Error("Account not found");
    }

    return {
      currency: response.currency,
      amount: response.amount,
    };
  }

  async getInstitutions({ countryCode }: GetInstitutionsRequest) {
    if (!countryCode) {
      throw Error("countryCode is missing");
    }

    const response = await this.#api.getInstitutions({
      countries: [countryCode],
    });

    const institutions = Array.isArray(response)
      ? response
      : response?.results || [];

    return (institutions as Partial<Connector>[]).map(
      transformInstitution as (institution: Partial<Connector>) => {
        id: string;
        name: string;
        logo: string;
        provider: "pluggy";
      }
    );
  }

  async createPixTransfer({
    fromAccountId,
    toAccountId,
    amount,
  }: {
    fromAccountId: string;
    toAccountId: string;
    amount: number;
  }) {
    if (!fromAccountId || !toAccountId || !amount) {
      throw Error("fromAccountId, toAccountId and amount are required");
    }
    return this.#api.createPixTransfer({ fromAccountId, toAccountId, amount });
  }

  async deleteAccounts({ accessToken }: DeleteAccountsRequest) {
    if (!accessToken) {
      throw Error("accessToken is missing");
    }

    return;
  }

  async getConnectionStatus({ accessToken }: GetConnectionStatusRequest) {
    if (!accessToken) {
      throw Error("accessToken is missing");
    }

    return { status: "connected" as const };
  }

  async deleteConnection({ accessToken }: DeleteConnectionRequest) {
    if (!accessToken) {
      throw Error("accessToken is missing");
    }
  }
}
