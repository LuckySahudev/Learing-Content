const pool = require("../config/db");

exports.getCustomer = async (req, res) => {
  let data = await pool.query("SELECT * FROM customers ");
  await res.json(data.rows);
}

exports.setCustomer = async (req, res) => {
  try {
    const { name } = req.body;

    const data = await pool.query(
      "INSERT INTO customers (cust_name) VALUES ($1) RETURNING *",
      [name]
    );

    res.json(data.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteCustomer = async (req, res) => {
  try {
    const { name } = req.body;

    const data = await pool.query(
      "DELETE FROM customers WHERE cust_name = $1 RETURNING *",
      [name]
    );

    res.json(data.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

