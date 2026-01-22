const mysql = require('mysql2/promise');
const fs = require('fs');
require('dotenv').config();

async function setupDatabase() {
  try {
    console.log('Connecting to database...');
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      multipleStatements: true
    });

    console.log('✓ Connected to database');
    console.log('Reading schema file...');
    
    // Use the new init.sql file instead
    let sql = fs.readFileSync('./database/init.sql', 'utf8');
    
    // Split SQL into individual statements and execute one by one
    const statements = sql.split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0);
    
    console.log(`Found ${statements.length} SQL statements to execute...\n`);
    
    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      try {
        await connection.query(statement);
        console.log(`✓ Statement ${i + 1}/${statements.length} executed`);
      } catch (error) {
        console.error(`✗ Error on statement ${i + 1}:`, error.message);
        throw error;
      }
    }
    
    console.log('\n✓ Database setup completed successfully!');
    console.log('✓ Tables created: users, tasks');
    console.log('✓ Sample data inserted');
    
    await connection.end();
    process.exit(0);
  } catch (error) {
    console.error('\n✗ Setup failed:', error.message);
    process.exit(1);
  }
}

setupDatabase();
