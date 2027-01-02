import { pool } from "../db.js";

export const getByCommission = async (id) => (await pool.query(
  `SELECT u.id, u.note, u.progress, u.created_at AS "createdAt", c.title AS "commissionTitle"
   FROM updates u JOIN commissions c ON c.id = u.commission_id
   WHERE c.id = $1 ORDER BY u.id`, [id])).rows;

export const create = async (commissionId, { note, progress }) => (await pool.query(
  `INSERT INTO updates (commission_id, note, progress) VALUES ($1, $2, $3)
   RETURNING id, commission_id AS "commissionId", note, progress, created_at AS "createdAt"`,
  [commissionId, note, progress])).rows[0];

export const remove = async (id) =>
  (await pool.query("DELETE FROM updates WHERE id = $1", [id])).rowCount > 0;