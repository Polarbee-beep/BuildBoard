import { HttpError } from "../middleware/errors.js";

const URL = process.env.RATES_API_URL || "https://open.er-api.com/v6/latest/USD";

export async function convert(amount, currency) {
  let body;
  try {
    const response = await fetch(URL, { signal: AbortSignal.timeout(5000) });
    body = await response.json();
    if (!response.ok || body.result !== "success") throw new Error("Bad response");
  } catch {
    throw new HttpError(502, "Exchange rate service is unavailable");
  }
  const rate = body.rates?.[currency];
  if (!rate) throw new HttpError(400, "Unsupported currency");
  return { amountUsd: amount, currency, rate, converted: Math.round(amount * rate * 100) / 100 };
}