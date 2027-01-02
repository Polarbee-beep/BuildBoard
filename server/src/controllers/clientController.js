import * as model from "../models/clientModel.js";
import * as commissions from "../models/commissionModel.js";
import { found } from "../middleware/errors.js";

const clean = ({ name, email }) => ({ name: name.trim(), email: email.toLowerCase() });
const load = async (id) => found(await model.getById(id), "Client");

export async function listClients(req, res) {
  res.json(await model.getAll());
}

export async function getClient(req, res) {
  res.json(await load(req.params.id));
}

export async function createClient(req, res) {
  const client = await model.create(clean(req.body));
  res.status(201).location(`/api/clients/${client.id}`).json(client);
}

export async function updateClient(req, res) {
  res.json(found(await model.update(req.params.id, clean(req.body)), "Client"));
}

export async function deleteClient(req, res) {
  found(await model.remove(req.params.id), "Client");
  res.status(204).end();
}

export async function listClientCommissions(req, res) {
  await load(req.params.id);
  res.json(await commissions.getByClient(req.params.id));
}