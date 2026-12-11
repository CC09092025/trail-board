require("dotenv").config();

const sql = require("mssql");

const config = {
  server: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 1433,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

let poolPromise;

function getPool() {
  if (!poolPromise) {
    poolPromise = sql.connect(config);
  }

  return poolPromise;
}

async function getCategories() {
  const pool = await getPool();
  const result = await pool.request().query(
    "SELECT id, name FROM categories ORDER BY id;"
  );

  return result.recordset;
}

async function getTasks() {
  const pool = await getPool();
  const result = await pool.request().query(
    `SELECT t.id, t.title, t.completed, t.category_id, c.name AS category_name, t.trail_id
     FROM tasks t
     JOIN categories c ON c.id = t.category_id
     ORDER BY t.id DESC;`
  );

  return result.recordset;
}

async function addTask(title, categoryId) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input("title", sql.NVarChar(80), title)
    .input("categoryId", sql.Int, categoryId)
    .query(
      `INSERT INTO tasks (title, category_id)
       OUTPUT INSERTED.id, INSERTED.title, INSERTED.completed, INSERTED.category_id
       VALUES (@title, @categoryId);`
    );

  return result.recordset[0];
}

async function toggleTask(id, completed) {
  const pool = await getPool();
  const request = pool.request().input("id", sql.Int, id);

  if (typeof completed === "boolean") {
    request.input("completed", sql.Bit, completed);
  }

  const result = await request.query(
    `UPDATE tasks
       SET completed = ${typeof completed === "boolean" ? "@completed" : "CASE WHEN completed = 1 THEN 0 ELSE 1 END"}
       OUTPUT INSERTED.id, INSERTED.title, INSERTED.completed, INSERTED.category_id
       WHERE id = @id;`
  );

  return result.recordset[0] || null;
}

async function removeTask(id) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input("id", sql.Int, id)
    .query("DELETE FROM tasks WHERE id = @id;");

  return result.rowsAffected[0] > 0;
}

module.exports = {
  getCategories,
  getTasks,
  addTask,
  toggleTask,
  removeTask
};
