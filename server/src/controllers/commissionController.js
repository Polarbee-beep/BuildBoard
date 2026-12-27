import * as model from "../models/commissionModel.js";

function validateBody(body) {
  const { title, clientName, buildType, description, budget } = body;

  if (!title || typeof title !== "string") {
    return "title is required and must be a string";
  }
  if (!clientName || typeof clientName !== "string") {
    return "clientName is required and must be a string";
  }
  if (!buildType || typeof buildType !== "string") {
    return "buildType is required and must be a string";
  }
  if (!description || typeof description !== "string") {
    return "description is required and must be a string";
  }
  if (budget === undefined || typeof budget !== "number") {
    return "budget is required and must be a number";
  }
  if (budget < 0) {                                 // new 
    return "budget must be 0 or greater";
  }

  return null;
}

export function listCommissions(req, res) {
  const commissions = model.getAll({
    search: req.query.search,
    limit: req.query.limit,
    status: req.query.status          // added
  });
  res.status(200).json(commissions);
}

export function getCommission(req, res) {
  const commission = model.getById(req.params.id);
  if (!commission) {
    return res.status(404).json({ message: "Commission not found" });
  }
  res.status(200).json(commission);
}

export function createCommission(req, res) {
  const error = validateBody(req.body);
  if (error) {
    return res.status(400).json({ message: error });
  }

  const commission = model.create(req.body);
  res.status(201).json(commission);
}

export function updateCommission(req, res) {
  const error = validateBody(req.body);
  if (error) {
    return res.status(400).json({ message: error });
  }

  const commission = model.update(req.params.id, req.body);
  if (!commission) {
    return res.status(404).json({ message: "Commission not found" });
  }
  res.status(200).json(commission);
}

export function deleteCommission(req, res) {
  const deleted = model.remove(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: "Commission not found" });
  }
  res.status(204).send();
}