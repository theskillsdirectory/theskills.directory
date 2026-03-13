/**
 * Database Setup Script
 *
 * This script helps you set up your Supabase database.
 * Run this script after you've configured your Supabase project and environment variables.
 */

const fs = require('fs')
const path = require('path')

console.log('Database Setup Guide\n')

// Check if environment variables are set
const requiredEnvVars = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY'
]

const missingVars = requiredEnvVars.filter(varName => !process.env[varName])

if (missingVars.length > 0) {
  console.log('Missing environment variables:')
  missingVars.forEach(varName => {
    console.log('   - ' + varName)
  })
  console.log('\nPlease update your .env.local file with your Supabase credentials.')
  console.log('   You can find these in your Supabase project dashboard.')
  process.exit(1)
}

console.log('Environment variables configured')

// List migration files
const migrationsDir = path.join(__dirname, '..', 'supabase', 'migrations')
let migrationFiles = []

try {
  migrationFiles = fs.readdirSync(migrationsDir)
    .filter(file => file.endsWith('.sql'))
    .sort()

  if (migrationFiles.length > 0) {
    console.log('\nFound ' + migrationFiles.length + ' migration files:')
    migrationFiles.forEach((file, index) => {
      console.log('   ' + (index + 1) + '. ' + file)
    })
  } else {
    console.log('\nNo migration files found yet.')
    console.log('   Add your SQL migration files to: supabase/migrations/')
  }
} catch (error) {
  console.log('\nMigrations folder is empty.')
  console.log('   Add your SQL migration files to: supabase/migrations/')
}

console.log('\nNext Steps:')
console.log('1. Go to your Supabase project dashboard')
console.log('2. Navigate to the SQL Editor')
console.log('3. Create your database schema')

if (migrationFiles.length > 0) {
  console.log('4. Run your migration files in order:')
  migrationFiles.forEach((file, index) => {
    console.log('   ' + (index + 1) + '. supabase/migrations/' + file)
  })
}

console.log('\nUseful links:')
console.log('   - Supabase Dashboard: https://app.supabase.com/')
console.log('   - SQL Editor: [Your Project] > SQL Editor')
console.log('   - Database: [Your Project] > Database > Tables')

console.log('\nPro tip: You can also use the Supabase CLI to run migrations automatically!')
console.log('   Installation: npm install -g supabase')
console.log('   Login: supabase login')
console.log('   Link project: supabase link --project-ref your-project-ref')
