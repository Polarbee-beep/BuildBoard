import * as model from "../models/clientModel.js";
import { getByClient } from "../models/commissionModel.js";

const notFound = (res) => res.status(404).json({ message: "Client not found" });
const valid = (b = {}) => [b.name, b.email].every((v) => typeof v === "string" && v.trim());
const invalid = (res) => res.status(400).json({ message: "name and email are required" });

export async function list(req, res) {
  res.json(await model.getAll());
}

export async function get(req, res) {
  const item = await model.getById(req.params.id);
  item ? res.json(item) : notFound(res);
}

export async function create(req, res) {
  if (!valid(req.body)) return invalid(res);
  const item = await model.create(req.body);
  res.status(201).location(`/api/clients/${item.id}`).json(item);
}

export async function update(req, res) {
  if (!valid(req.body)) return invalid(res);
  const item = await model.update(req.params.id, req.body);
  item ? res.json(item) : notFound(res);
}

export async function remove(req, res) {
  (await model.remove(req.params.id)) ? res.status(204).end() : notFound(res);
}

export async function commissions(req, res) {
  if (!(await model.getById(req.params.id))) return notFound(res);
  res.json(await getByClient(req.params.id));
}