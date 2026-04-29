# Household Appliance Inventory System

Full-stack inventory app built with Node.js, Express, MySQL, and Bootstrap.

## Features

- Add a new appliance and create the user first if needed
- Search appliance details by serial number
- Update appliance and linked user details by serial number
- Delete appliance by serial number with confirmation
- Regex validation on both client and server

## Project Structure

- `app.js` and `server.js` for the Express app and entry point
- `routes/` for API routing
- `controllers/` for request handling
- `models/` for MySQL queries
- `utils/` for validation helpers
- `public/` for Bootstrap HTML, CSS, and browser JavaScript
- `sql/` for schema and dump files

## Database Setup

1. Create a MySQL database named `household_appliance_inventory`, or let the SQL script create it.
2. Import [sql/schema.sql](sql/schema.sql) to create the tables.
3. Import [sql/household_appliance_inventory_dump.sql](sql/household_appliance_inventory_dump.sql) if you want sample data.

## Environment Variables

Copy `.env.example` to `.env` and update the values:

- `PORT`
- `DB_HOST`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `DB_PORT`

## Run Locally

```bash
npm install
npm start
```

For development:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## API Endpoints

- `POST /add-appliance`
- `GET /search-appliance?serialNumber=...`
- `PUT /update-appliance`
- `DELETE /delete-appliance`

## Notes

- The app uses email to detect whether a user already exists when adding a new appliance.
- Deleting an appliance does not remove the related user record.