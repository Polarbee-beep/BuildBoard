import * as model from "../models/commissionModel.js";

const notFound = (res) => res.status(404).json({ message: "Commission not found" });

const valid = (b = {}) =>
  Number.isInteger(b.clientId) && Number.isInteger(b.budget) &&
  [b.title, b.buildType, b.description].every((v) => typeof v === "string" && v.trim());
const invalid = (res) => res.status(400).json({ message: "Invalid or missing fields" });

export async function list(req, res) {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);
  if (![page, limit].every((n) => Number.isInteger(n) && n > 0 && n <= 1000)) return invalid(res);
  const data = await model.getPage(limit, (page - 1) * limit);
  res.json({ data, page, limit, total: await model.count() });
}

export async function get(req, res) {
  const item = await model.getById(req.params.id);
  item ? res.json(item) : notFound(res);
}

export async function create(req, res) {
  if (!valid(req.body)) return invalid(res);
  const { id } = await model.create(req.body);
  res.status(201).location(`/api/commissions/${id}`).json(await model.getById(id));
}

export async function update(req, res) {
  if (!valid(req.body)) return invalid(res);
  if (!(await model.update(req.params.id, req.body))) return notFound(res);
  res.json(await model.getById(req.params.id));
}

export async function remove(req, res) {
  (await model.remove(req.params.id)) ? res.status(204).end() : notFound(res);
}

export async function budgetInKzt(req, res) {
  const item = await model.getById(req.params.id);
  if (!item) return notFound(res);
  try {
    const response = await fetch(process.env.RATES_API_URL, { signal: AbortSignal.timeout(5000) });
    const { rates } = await response.json();
    if (!response.ok || !rates?.KZT) throw new Error("Bad response");
    res.json({ usd: item.budget, kzt: Math.round(item.budget * rates.KZT) });
  } catch {
    res.status(502).json({ message: "Exchange rate service is unavailable" });
  }
}