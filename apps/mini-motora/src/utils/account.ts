export type AccountType = "depository" | "credit" | "other_asset" | "loan" | "other_liability";

export function getType(type: AccountType | string): AccountType {
  switch (type) {
    case "BANK":
    case "depository":
      return "depository";
    case "CREDIT":
    case "credit":
      return "credit";
    case "CRYPTO":
    case "crypto":
      return "other_asset";
    default:
      return "other_asset";
  }
}
