export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function found(value, name) {
  if (!value) throw new HttpError(404, `${name} not found`);
  return value;
}

export function errorHandler(err, req, res, next) {
  let status = 500;
  let message = "Internal server error";

  if (err instanceof HttpError) ({ status, message } = err);
  else if (err.type === "entity.parse.failed") [status, message] = [400, "Invalid JSON body"];
  else if (err.code === "23505") [status, message] = [409, "A record with this value already exists"];
  else if (["23503", "23001"].includes(err.code)) {
    [status, message] = req.method === "DELETE"
      ? [409, "Record is still referenced by other records"]
      : [400, "Referenced record does not exist"];
  } else if (["23502", "23514", "22P02", "22003"].includes(err.code)) [status, message] = [400, "Invalid input"];

  if (status === 500) console.error(err);
  res.status(status).json({ message });
}