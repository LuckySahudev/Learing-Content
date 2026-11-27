const { Pool } = require("pg");


// Connection to the DB server

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
// });


// Connection to the local pc server

const pool = new Pool({
  host: "localhost",
  port: 5432,
  user: "postgres",
  password: "sql674794",
  database: "estoredb",
});

pool
  .connect()
  .then((client) => {
    console.log("✅ PostgreSQL Connected Successfully");
    client.release();
  })
  .catch((err) => {
    console.error("❌ Database Connection Failed");
    console.error(err.message);
    process.exit(1);
  });

module.exports = pool;
