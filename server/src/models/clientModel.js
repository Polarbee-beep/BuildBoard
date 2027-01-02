import { pool } from "../db.js";

const one = async (sql, params) => (await pool.query(sql, params)).rows[0];

export const getAll = async () => (await pool.query("SELECT * FROM clients ORDER BY id")).rows;
export const getById = (id) => one("SELECT * FROM clients WHERE id = $1", [id]);
export const create = ({ name, email }) =>
  one("INSERT INTO clients (name, email) VALUES ($1, $2) RETURNING *", [name, email]);
export const update = (id, { name, email }) =>
  one("UPDATE clients SET name = $1, email = $2 WHERE id = $3 RETURNING *", [name, email, id]);
export const remove = async (id) => Boolean(await one("DELETE FROM clients WHERE id = $1 RETURNING id", [id]));