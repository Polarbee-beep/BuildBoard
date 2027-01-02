import { pool } from "../db.js";

const SELECT = `SELECT c.id, c.client_id AS "clientId", cl.name AS "clientName", c.title,
  c.build_type AS "buildType", c.description, c.budget::float8 AS budget, c.status
  FROM commissions c JOIN clients cl ON cl.id = c.client_id`;

export async function getAll({ search, page, limit }) {
  const term = `%${search.replace(/[\\%_]/g, "\\$&")}%`;
  const where = ` WHERE c.title ILIKE $1 OR cl.name ILIKE $1 OR c.build_type ILIKE $1 OR c.description ILIKE $1`;
  const [rows, count] = await Promise.all([
    pool.query(`${SELECT}${where} ORDER BY c.id LIMIT $2 OFFSET $3`, [term, limit, (page - 1) * limit]),
    pool.query(`SELECT COUNT(*)::int AS total FROM commissions c JOIN clients cl ON cl.id = c.client_id${where}`, [term])
  ]);
  return { data: rows.rows, page, limit, total: count.rows[0].total };
}

export async function getById(id) {
  return (await pool.query(`${SELECT} WHERE c.id = $1`, [id])).rows[0];
}

export async function getByClient(clientId) {
  return (await pool.query(`${SELECT} WHERE c.client_id = $1 ORDER BY c.id`, [clientId])).rows;
}

const values = (d) => [d.clientId, d.title, d.buildType, d.description, d.budget, d.status ?? null];

export async function create(data) {
  const { rows } = await pool.query(
    `INSERT INTO commissions (client_id, title, build_type, description, budget, status)
     VALUES ($1, $2, $3, $4, $5, COALESCE($6, 'Pending')) RETURNING id`, values(data));
  return getById(rows[0].id);
}

export async function update(id, data) {
  const { rowCount } = await pool.query(
    `UPDATE commissions SET client_id = $1, title = $2, build_type = $3, description = $4,
     budget = $5, status = COALESCE($6, status) WHERE id = $7`, [...values(data), id]);
  return rowCount ? getById(id) : null;
}

export async function remove(id) {
  return (await pool.query("DELETE FROM commissions WHERE id = $1", [id])).rowCount > 0;
}