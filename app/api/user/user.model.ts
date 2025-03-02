import pool from "@/lib/db";
import { User } from "./user.types";
import { TABLES } from "@/utils/tablename";

export const addUser = async (
  columns: string[],
  values: string[],
  placeholders: string
): Promise<User> => {
  try {
    const queryText: string = `
      INSERT INTO "${TABLES.USERS}" (${columns.join(", ")})
      VALUES (${placeholders})
      RETURNING *
      `;

    const result = await pool.query(queryText, values);

    return result.rows[0];
  } catch (error) {
    throw new Error(`Error adding user: ${error}`);
  }
};

export const findByEmail = async (email: string): Promise<User | undefined> => {
  try {
    const queryText: string = `
      SELECT 
        u.email
      FROM "${TABLES.USERS}" u
      WHERE u.email = $1 
        AND u.is_deleted = false
      `;

    const result = await pool.query(queryText, [email]);

    if (result.rowCount === 0) {
      return undefined;
    }

    return result.rows[0];
  } catch (error) {
    throw new Error(`Error finding user by email: ${error}`);
  }
};

export const findById = async (
    id: string
): Promise<User | undefined> => {
  try {
    const queryText: string = `
        SELECT 
          *
        FROM "${TABLES.USERS}"
        WHERE id = $1 
          AND is_deleted = false
        `;

    const result = await pool.query(queryText, [id]);

    if (result.rowCount === 0) return undefined;

    return result.rows[0];
  } catch (error) {
    throw new Error(`Error finding user by id: ${error}`);
  }
};

export const fetchUserById = async (
    id: string
): Promise<User | undefined> => {
  try {
    const queryText: string = `
      SELECT 
        u.id, 
        u.name, 
        u.email
      FROM "${TABLES.USERS}" u
      WHERE u.id = $1 
        AND u.is_deleted = false
      `;

    const result = await pool.query(queryText, [id as string]);

    if (result.rowCount === 0) return undefined;

    return result.rows[0];
  } catch (error) {
    throw new Error(`Error getting user: ${error}`);
  }
};
