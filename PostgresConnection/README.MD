1. Install postgres
	commmand: npm install pg

	-> command is use to install the postgress

2. Create server 
	-> create server with the help of express

3. Create Folder and file 

	config
		'-> db.js
	
	-> create config folder 
	-> create db.js inside the config folder 

4. Setup inside db.js

	1. Connection to Neon like postgres database server

		1. Destructuring of Pool 

			```javascript
			const { Pool } = require("pg");
			```
			-> Pool is part of the pg that contains multiple connections to the db
			-> Instead of continuestly connecting for each req
			-> Pool have already Preconnection 
			-> reqest can use it then release it 


		2. Creation of pool 

			```javascript
				const pool = new Pool({
				connectionString: process.env.DATABASE_URL,
				});
			```

			connectionString is string the helps to connect to db


		3. Check Connection

			```javascript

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
			
			```

			-> Client is a instance that is connected to the DB
			-> client.release() is use to release the instance so other req can use it 


		4. Export of pool
			
			```javascript
				module.exports = pool;
			```

		5. Import in server.js

			```javascript	
				require("./src/config/db");
			```

	2. Connection to local server on PC

		-> only step 2 is change 

		2. Creation of pool 

			```javascript
				const pool = new Pool({
					host: "localhost",
					port: 5432,
					user: "postgres",
					password: "admin123",
					database: "codenexus",
				});
			```
	

