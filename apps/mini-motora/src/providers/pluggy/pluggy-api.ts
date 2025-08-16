import xior from "xior";
import type {
  GetAccountBalanceResponse,
  GetConnectionStatusRequest,
  ProviderParams,
} from "../types";
import type {
  ConnectTokenResponse,
  GetAccountsRequest,
  GetInstitutionsRequest,
  GetInstitutionsResponse,
  GetStatusResponse,
  GetTransactionsParams,
  LinkTokenCreateRequest,
} from "./types";

type XiorInstance = ReturnType<typeof xior.create>;
type XiorRequestConfig = Parameters<typeof xior.create>[0];

interface AuthResponse {
  apiKey: string;
}

interface DecodedToken {
  payload: {
    exp: number;
  };
}

export class PluggyApi {
  #clientId: string;
  #clientSecret: string;
  #apiKey?: string;
  #baseUrl = "https://api.pluggy.ai";
  #backendUrl: string;

  constructor(params: Omit<ProviderParams, "provider">) {
    console.log("Initializing PluggyApi with params:", {
      clientId: params.envs.PLUGGY_CLIENT_ID,
    });
    this.#clientId = params.envs.PLUGGY_CLIENT_ID;
    this.#clientSecret = params.envs.PLUGGY_SECRET;
    this.#backendUrl = params.envs.BACKEND_URL;
    console.log("Client ID:", this.#clientId);
    console.log("Client Secret:", this.#clientSecret);
    console.log("Backend URL:", this.#backendUrl);
  }

  async #getApiKey() {
    console.log("Getting API key...");
    if (this.#apiKey && !this.#isTokenExpired(this.#apiKey)) {
      console.log("Using cached API key");
      return this.#apiKey;
    }

    try {
      console.log("Requesting new API key...");
      const response = await fetch(`${this.#baseUrl}/auth`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          clientId: this.#clientId,
          clientSecret: this.#clientSecret,
          nonExpiring: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Auth request failed with status ${response.status}`);
      }

      const data = (await response.json()) as AuthResponse;
      console.log("Received new API key");
      this.#apiKey = data.apiKey;
      return this.#apiKey;
    } catch (error) {
      console.error("Error getting API key:", error);
      throw error;
    }
  }

  #generateWebhookUrl(environment: "sandbox" | "production") {
    console.log("Generating webhook URL...");
    console.log("Environment (for logging/other logic):", environment);
    const url = `${this.#backendUrl}/api/webhook/pluggy`;
    return url;
  }

  #isTokenExpired(token: string): boolean {
    console.log("Checking if token is expired...");
    try {
      const parts = token.split(".");
      if (parts.length !== 3) {
        console.log("Token format invalid");
        return true;
      }

      const base64Payload = parts[1];
      if (!base64Payload) {
        console.log("No payload in token");
        return true;
      }

      const payload = JSON.parse(
        atob(base64Payload)
      ) as DecodedToken["payload"];
      const isExpired = payload.exp <= Math.floor(Date.now() / 1000);
      console.log("Token expiration check:", {
        isExpired,
        expiresAt: new Date(payload.exp * 1000),
      });
      return isExpired;
    } catch (error) {
      console.error("Error checking token expiration:", error);
      return true;
    }
  }

  async getAccounts({ id, institutionId }: GetAccountsRequest) {
    console.log("Getting accounts for:", { id, institutionId });
    try {
      const response = await this.#get<{ results: any[] }>(
        `/items/${id}/accounts`
      );
      console.log("Received accounts response:", response);

      const institution = await this.getInstitutionById(Number(institutionId));
      console.log("Received institution details:", institution);

      return response.results.map((account) => ({
        ...account,
        institution,
      }));
    } catch (error) {
      console.error("Error getting accounts:", error);
      throw error;
    }
  }

  async getTransactions({ accountId, itemId, latest }: GetTransactionsParams) {
    console.log("Getting transactions:", { accountId, itemId, latest });
    try {
      const path = `/items/${itemId}/transactions`;
      const response = await this.#get<{ results: any[] }>(path);
      console.log("Received transactions:", response);
      return latest ? response.results : response;
    } catch (error) {
      console.error("Error getting transactions:", error);
      throw error;
    }
  }

  async getHealthCheck() {
    console.log("Performing health check...");
    try {
      const response = await fetch(
        "https://status.pluggy.ai/api/v2/status.json"
      );
      console.log("Health check response status:", response.status);

      if (!response.ok) {
        console.log("Health check failed with status:", response.status);
        return false;
      }

      const data = (await response.json()) as GetStatusResponse;
      console.log("Health check data:", data);
      return ["none", "minor"].includes(data.status.indicator);
    } catch (error) {
      console.error("Health check error:", error);
      return false;
    }
  }

  async getAccountBalance(
    accountId: string,
    itemId: string
  ): Promise<GetAccountBalanceResponse | undefined> {
    console.log("Getting account balance:", { accountId, itemId });
    try {
      const response = await this.#get<{
        currencyCode: string;
        balance: number;
      }>(`/items/${itemId}/accounts/${accountId}`);
      console.log("Account balance response:", response);

      return {
        currency: response.currencyCode,
        amount: response.balance,
      };
    } catch (error) {
      console.error("Error getting account balance:", error);
      throw error;
    }
  }

  async getInstitutions({
    countries,
    sandbox,
  }: GetInstitutionsRequest): Promise<GetInstitutionsResponse> {
    console.log("Getting institutions:", { countries, sandbox });
    try {
      const apiKey = await this.#getApiKey();
      const response = await this.#get<{ results: GetInstitutionsResponse }>(
        "/connectors",
        apiKey,
        {
          countries: countries?.join(",") ?? "BZ",
          sandbox: sandbox ? "true" : "false",
        }
      );
      console.log("Received institutions:", response);
      return response.results;
    } catch (error) {
      console.error("Error getting institutions:", error);
      throw error;
    }
  }

  async getInstitutionById(id: number) {
    console.log("Getting institution by id:", id);
    try {
      const response = await this.#get(`/connectors/${id}`);
      console.log("Received institution:", response);
      return response;
    } catch (error) {
      console.error("Error getting institution:", error);
      throw error;
    }
  }

  async getConnectionStatus({ id }: GetConnectionStatusRequest) {
    console.log("Getting connection status for:", id);
    try {
      const response = await this.#get(`/consents/${id}`);
      console.log("Connection status:", response);
      return response;
    } catch (error) {
      console.error("Error getting connection status:", error);
      throw error;
    }
  }

  async deleteAccounts() {
    console.log("Delete accounts method called but not implemented");
  }

  async linkTokenCreate({
    userId,
    environment = "sandbox",
  }: LinkTokenCreateRequest): Promise<ConnectTokenResponse> {
    console.log("Creating link token:", { userId });
    try {
      const apiKey = await this.#getApiKey();
      const response = await this.#post<{ accessToken: string }>(
        "/connect_token",
        apiKey,
        {
          clientUserId: userId,
          webhookUrl: this.#generateWebhookUrl(environment),
        }
      );
      console.log("Link token created:", response.accessToken);
      return {
        accessToken: response.accessToken,
      };
    } catch (error) {
      console.error("Error creating link token:", error);
      throw error;
    }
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
    console.log("Creating PIX transfer (template):", {
      fromAccountId,
      toAccountId,
      amount,
    });
    // TODO: Implement using Pluggy Payments / PIX docs when available
    // Placeholder response to guide implementation during the challenge
    return {
      id: `pix_${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`,
      status: "created" as const,
    };
  }

  async #getApi(apiKey?: string): Promise<XiorInstance> {
    console.log("Creating API instance with baseURL:", this.#baseUrl);
    const key = apiKey || (await this.#getApiKey());
    return xior.create({
      baseURL: this.#baseUrl,
      timeout: 30_000,
      headers: {
        Accept: "application/json",
        "X-API-KEY": key,
      },
    });
  }

  async #get<TResponse>(
    path: string,
    apiKey?: string,
    params?: Record<string, string>,
    config?: XiorRequestConfig
  ): Promise<TResponse> {
    try {
      const api = await this.#getApi(apiKey);
      const response: any = await api.get(path, { params, ...(config || {}) });
      return response.data as TResponse;
    } catch (error) {
      console.error("GET request failed:", error);
      throw error;
    }
  }

  async #post<TResponse>(
    path: string,
    apiKey?: string,
    body?: unknown,
    config?: XiorRequestConfig
  ): Promise<TResponse> {
    console.log("Making POST request:", { path, body });
    try {
      const api = await this.#getApi(apiKey);
      const response: any = await api.post(path, body, config as any);
      console.log("POST response received here in pluggy-api.ts:", response);
      return response.data as TResponse;
    } catch (error) {
      console.error("POST request failed:", error);
      throw error;
    }
  }

  async #_delete<TResponse>(
    path: string,
    apiKey?: string,
    params?: Record<string, string>,
    config?: XiorRequestConfig
  ): Promise<TResponse> {
    console.log("Making DELETE request:", { path, params });
    try {
      const api = await this.#getApi(apiKey);
      const response: any = await api.delete(path, {
        params,
        ...(config || {}),
      } as any);
      console.log("DELETE response received:", response);
      return response.data as TResponse;
    } catch (error) {
      console.error("DELETE request failed:", error);
      throw error;
    }
  }
}
