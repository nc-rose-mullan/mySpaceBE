# Space API for FE routing lectures

This is an express server with a psql database created for the routing and posting lectures.

## Running locally

Requires Node and a running local PostgreSQL.

1. Install dependencies: `npm install`
2. Create two env files in the project root (they are gitignored):
   - `.env.development` containing `DATABASE_URL=postgres://localhost:5432/space_db`
   - `.env.test` containing `DATABASE_URL=postgres://localhost:5432/space_db_test`
3. Create the databases: `npm run setup-dbs`
4. Seed the dev database: `npm run seed`
5. Start the server: `npm start` (or `npm run listen` for nodemon). It runs on http://localhost:9090/api
6. Run the tests: `npm test` (the test DB is reseeded before each test)

## Hosting

Hosted with the server on [Render](https://render.com) and the database on [Neon](https://neon.tech).

1. Create a Neon database and copy its connection string.
2. Add a `.env.production` file containing `DATABASE_URL=<neon connection string>`, then run `npm run seed:prod` (this runs the migrations and seeds the dev data).
3. Create a Render Web Service from this repo: build command `npm install`, start command `npm start`, environment variables `NODE_ENV=production` and `DATABASE_URL=<neon connection string>`.
4. Render redeploys automatically on pushes to `master`. Free services sleep when idle, so the first request can take up to a minute.

## Endpoints

The endpoints serve up the following:

### `GET /api`

- serves up a json representation of all the available endpoints of the api

### `GET /api/planets`

- serves an array of all planets
- acceptable queries:

```json
{
  "sort_by": ["au_from_sun", "planet_name", "moon_count"],
  "order_by": ["asc", "desc"],
  "type": ["rock", "gas"]
}
```

- Example response:

```json
{
  "planets": [
    {
      "planet_name": "Mercury",
      "planet_id": 1,
      "au_from_sun": "0.39",
      "type": "rock",
      "moon_count": "0"
    }
  ]
}
```

### `POST /api/planets`

- creates a new planet and responds with the new planet object, including planet_id
- POST body requirements:

| key                 | required?    | datatype                                                          |
| ------------------- | ------------ | ----------------------------------------------------------------- |
| planet_name         | REQUIRED     | string                                                            |
| au_from_sun         | REQUIRED     | number (**must be a small number**, ideally < 99, can be decimal) |
| type                | REQUIRED     | string (**must be either 'rock' or 'gas'**)                       |
| img                 | not required | string                                                            |
| mean_diameter_miles | not required | number                                                            |
| fun_fact            | not required | string                                                            |
| mean_temp_c         | not required | number                                                            |

- Example request body

```json
{
  "planet_name": "Gallifrey",
  "au_from_sun": 7.5,
  "type": "rock"
},
```

- Example response:

```json
{
  "planet": {
    "planet_id": 9,
    "planet_name": "Gallifrey",
    "img": null,
    "type": "rock",
    "au_from_sun": "7.5",
    "mean_diameter_miles": null,
    "fun_fact": null,
    "mean_temp_c": null
  }
}
```

### `GET /api/planets/:planet_id`

- serves the requested planet object (with the image_url + oter data)
- Example response

```json
{
  "planet": {
    "planet_name": "Mercury",
    "planet_id": 1,
    "au_from_sun": "0.39",
    "type": "rock",
    "img": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Mercury_in_color_-_Prockter07-edit1.jpg/1200px-Mercury_in_color_-_Prockter07-edit1.jpg",
    "mean_diameter_miles": "3032",
    "fun_fact": "Mercury is only the second hottest planet.",
    "mean_temp_c": "167",
    "moon_count": "0"
  }
}
```
