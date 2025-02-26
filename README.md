# Mentors Information Site

## Project Overview

This is a Next.js project using the App Router and MySQL as the database. The project runs on port `3000` and interacts directly with the database using SQL queries.

## Prerequisites

Ensure you have the following installed before running the project:

- Node.js (Latest LTS version recommended)
- MySQL database

## Getting Started

### 1. Clone the Repository

```sh
git clone https://gitlab.com/mentors-it/mentors-informartion.git
cd mentors-informartion
```

### 2. Install Dependencies

```sh
npm install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory and add the following:

```sh
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
```

For production, create a `.env.production` file with the necessary production credentials.

### 4. Run the Development Server

```sh
npm run dev
```

The project will be available at `http://localhost:3000`

### 5. Build and Start the Production Server

```sh
npm run build
npm run start
```

## Scripts

- `npm run dev` – Runs the development server.
- `npm run build` – Builds the application without linting.
- `npm run start` – Starts the production server.
- `npm run export` – Exports the app as static files.
- `npm run lint` – Runs the linting process.

## Database Connection

This project connects directly to the MySQL database using SQL queries without an admin panel. Ensure the database is properly configured and running.

## Deployment

For production deployment:

1. Set up the `.env.production` file.
2. Build the project using `npm run build`.
3. Start the server with `npm run start`.

## Project Owner

**Mentors' Learning**  
**Website:** https://www.mentorslearning.com/
