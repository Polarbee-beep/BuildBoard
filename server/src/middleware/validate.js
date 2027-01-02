import { HttpError } from "./errors.js";

const STATUSES = ["Pending", "In progress", "Completed"];
const text = (v) => typeof v === "string" && v.trim().length > 0;
const int = (v, min, max = 2147483647) => Number.isInteger(v) && v >= min && v <= max;

const rules = {
  commission: {
    clientId: [(v) => int(v, 1), "a positive integer"],
    title: [text, "a non-empty string"],
    buildType: [text, "a non-empty string"],
    description: [text, "a non-empty string"],
    budget: [(v) => typeof v === "number" && v >= 0 && v < 1e8, "a number from 0 to 99999999"],
    status: [(v) => v === undefined || STATUSES.includes(v), `one of: ${STATUSES.join(", ")}`]
  },
  client: {
    name: [(v) => text(v) && v.trim().length >= 2, "at least 2 characters"],
    email: [(v) => typeof v === "string" && /^\S+@\S+\.\S+$/.test(v), "a valid email"]
  },
  update: {
    note: [text, "a non-empty string"],
    progress: [(v) => int(v, 0, 100), "an integer from 0 to 100"]
  }
};

export const validate = (type) => (req, res, next) => {
  for (const [field, [ok, expected]] of Object.entries(rules[type])) {
    if (!ok(req.body?.[field])) throw new HttpError(400, `${field} must be ${expected}`);
  }
  next();
};
