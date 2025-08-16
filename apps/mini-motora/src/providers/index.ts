import { logger } from "@/utils/logger";
import { PluggyProvider } from "./pluggy/pluggy-provider";

import type {
  DeleteAccountsRequest,
  DeleteConnectionRequest,
  GetAccountBalanceRequest,
  GetAccountsRequest,
  GetConnectionStatusRequest,
  GetHealthCheckResponse,
  GetInstitutionsRequest,
  GetTransactionsRequest,
  ProviderParams,
} from "./types";

export class Provider {
  #name?: string;
  #provider: PluggyProvider | null = null;

  constructor(params?: ProviderParams) {
    this.#name = params?.provider;

    if (!params) return;

    switch (params.provider) {
      case "pluggy":
        this.#provider = new PluggyProvider(params);
        break;

      default:
    }
  }

  async getHealthCheck(
    params: Omit<ProviderParams, "provider">
  ): Promise<GetHealthCheckResponse> {
    // Log de variables de entorno disponibles
    console.log("Available env vars:", Object.keys(params.envs));

    const pluggy = new PluggyProvider(params);

    try {
      const [isPluggyHealthy] = await Promise.all([pluggy.getHealthCheck()]);

      return {
        pluggy: {
          healthy: isPluggyHealthy,
        },
      };
    } catch {
      throw Error("Something went wrong");
    }
  }

  async getTransactions(params: GetTransactionsRequest) {
    logger(
      "getTransactions:",
      `provider: ${this.#name} id: ${params.accountId}`
    );
    const data = await this.#provider?.getTransactions(params);
    if (data) return data;
    return [];
  }

  async getAccounts(params: GetAccountsRequest) {
    logger("getAccounts:", `provider: ${this.#name}`);
    const data = await this.#provider?.getAccounts(params);
    if (data) return data;
    return [];
  }

  async getAccountBalance(params: GetAccountBalanceRequest) {
    logger(
      "getAccountBalance:",
      `provider: ${this.#name} id: ${params.accountId}`
    );
    const data = await this.#provider?.getAccountBalance(params);
    if (data) return data;
    return null;
  }

  async getInstitutions(params: GetInstitutionsRequest) {
    logger("getInstitutions:", `provider: ${this.#name}`);
    const data = await this.#provider?.getInstitutions(params);
    if (data) return data;
    return [];
  }

  async deleteAccounts(params: DeleteAccountsRequest) {
    logger("deleteAccounts:", `provider: ${this.#name}`);
    return this.#provider?.deleteAccounts(params);
  }

  async getConnectionStatus(params: GetConnectionStatusRequest) {
    logger("getConnectionStatus:", `provider: ${this.#name}`);
    const data = await this.#provider?.getConnectionStatus(params);
    if (data) return data;
    return { status: "connected" };
  }

  async deleteConnection(params: DeleteConnectionRequest) {
    logger("deleteConnection:", `provider: ${this.#name}`);
    return this.#provider?.deleteConnection(params);
  }
}
