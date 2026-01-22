// Script to generate bcrypt password hashes for default users
// Run this to get the actual password hashes for the SQL file

const bcrypt = require('bcryptjs');

async function generateHashes() {
  console.log('Generating password hashes...\n');
  
  // Admin password: admin123
  const adminHash = await bcrypt.hash('admin123', 10);
  console.log('Admin password (admin123):');
  console.log(adminHash);
  console.log('');
  
  // Employee password: employee123
  const employeeHash = await bcrypt.hash('employee123', 10);
  console.log('Employee password (employee123):');
  console.log(employeeHash);
  console.log('');
  
  console.log('Copy these hashes to backend/database/schema.sql');
}

generateHashes();
