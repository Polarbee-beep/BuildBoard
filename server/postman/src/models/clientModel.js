import { pool } from "../db.js";

const SELECT = `SELECT c.id, c.client_id AS "clientId", cl.name AS "clientName", c.title,
  c.build_type AS "buildType", c.description, c.budget
  FROM commissions c JOIN clients cl ON cl.id = c.client_id`;
const run = async (sql, params) => (await pool.query(sql, params)).rows;
const values = (d) => [d.clientId, d.title, d.buildType, d.description, d.budget];

export const getPage = (limit, offset) => run(`${SELECT} ORDER BY c.id LIMIT $1 OFFSET $2`, [limit, offset]);
export const count = async () => (await run("SELECT COUNT(*)::int AS total FROM commissions"))[0].total;
export const getById = async (id) => (await run(`${SELECT} WHERE c.id = $1`, [id]))[0];
export const getByClient = (id) => run(`${SELECT} WHERE c.client_id = $1 ORDER BY c.id`, [id]);

export const create = async (data) => (await run(
  `INSERT INTO commissions (client_id, title, build_type, description, budget)
   VALUES ($1, $2, $3, $4, $5) RETURNING id`, values(data)))[0];

export const update = async (id, data) => (await run(
  `UPDATE commissions SET client_id = $1, title = $2, build_type = $3, description = $4, budget = $5
   WHERE id = $6 RETURNING id`, [...values(data), id]))[0];

export const remove = async (id) => (await run("DELETE FROM commissions WHERE id = $1 RETURNING id", [id]))[0];