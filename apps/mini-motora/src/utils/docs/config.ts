import { description } from './description';

export const apiConfig = {
  openapi: "3.1.0",
  info: {
    title: "BUFI | Motora API 👻",
    version: "v1",
    description: description,
  },
  servers: [
    {
      url: "https://motora.bu.finance/v1",
      description: "Production Server"
    },
    {
      url: "https://staging-motora.bu.finance/v1",
      description: "Staging Server"
    },
    {
      url: "http://localhost:3002",
      description: "Local Development"
    }
  ],
  externalDocs: {
    description: "Find out more about BUFI",
    url: "https://bu.finance"
  }
}