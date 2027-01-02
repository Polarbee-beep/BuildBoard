export function validateId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return res.status(400).json({ message: "Invalid id" });
  }

  // attach the cleaned number so controllers don't need to convert again
  req.params.id = id;
  next();
}