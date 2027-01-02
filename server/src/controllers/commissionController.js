import * as model from "../models/commissionModel.js";
import * as updates from "../models/updateModel.js";
import { HttpError, found } from "../middleware/errors.js";
import { convert } from "../models/rateModel.js";

function positive(value, fallback, name) {
  if (value === undefined) return fallback;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1 || n > 1000000) throw new HttpError(400, `${name} must be a positive integer`);
  return n;
}

const load = async (id) => found(await model.getById(id), "Commission");

export async function listCommissions(req, res) {
  res.json(await model.getAll({
    search: String(req.query.search ?? ""),
    page: positive(req.query.page, 1, "page"),
    limit: Math.min(positive(req.query.limit, 10, "limit"), 100)
  }));
}

export async function getCommission(req, res) {
  res.json(await load(req.params.id));
}

export async function createCommission(req, res) {
  const commission = await model.create(req.body);
  res.status(201).location(`/api/commissions/${commission.id}`).json(commission);
}

export async function updateCommission(req, res) {
  res.json(found(await model.update(req.params.id, req.body), "Commission"));
}

export async function deleteCommission(req, res) {
  found(await model.remove(req.params.id), "Commission");
  res.status(204).end();
}

export async function listUpdates(req, res) {
  await load(req.params.id);
  res.json(await updates.getByCommission(req.params.id));
}

export async function createUpdate(req, res) {
  await load(req.params.id);
  const update = await updates.create(req.params.id, req.body);
  res.status(201).location(`/api/updates/${update.id}`).json(update);
}

export async function deleteUpdate(req, res) {
  found(await updates.remove(req.params.id), "Update");
  res.status(204).end();
}

export async function convertBudget(req, res) {
  const currency = String(req.query.currency ?? "KZT").toUpperCase();
  if (!/^[A-Z]{3}$/.test(currency)) throw new HttpError(400, "currency must be a 3-letter code");
  const { budget } = await load(req.params.id);
  res.json(await convert(budget, currency));
}