# Space API for FE routing lectures

This is an express server with a psql database created for the routing and posting lectures.

## Hosting

- The express server is hosted on Heroku [here](https://space-facts.herokuapp.com/api) https://space-facts.herokuapp.com/api. It is set up to automatically deploy based on any pushes to master.
- The Heroku app is owned by the northcoders-dev Heroku account.
- The Database is hosted on elephantSQL under the same account.

## Seeding prod

- If you need to seed production add a `production.env` file and add DATABASE_URL=<url_from_elephant_sql>
- Run the `seed:prod` script

## Knexfile update

When seeding production you may experience an error making reference to `self signed certificate`. If this is the case, ensure you have updated you knexfile so that the production config object looks like the following:

```js
...
 production: {
    connection: {
      connectionString: DB_URL,
      ssl: {
        rejectUnauthorized: false,
      },
    },
  },
  ...
```

## Endpoints

The endpoints serve up the following:

### `GET /api`

- serves up a json representation of all the available endpoints of the api

### `GET /api/planets`

- serves an array of all planets
- acceptable queries:

```json
{
  "sort_by": ["au_from_sun", "name", "moon_count"],
  "order_by": ["asc", "desc"],
  "type": ["rock", "gas"]
}
```

- Example response:

```json
{
  "planets": [
    {
      "name": "Mercury",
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
| name                | REQUIRED     | string                                                            |
| au_from_sun         | REQUIRED     | number (**must be a small number**, ideally < 99, can be decimal) |
| type                | REQUIRED     | string (**must be either 'rock' or 'gas'**)                       |
| img                 | not required | string                                                            |
| mean_diameter_miles | not required | number                                                            |
| fun_fact            | not required | string                                                            |
| mean_temp_c         | not required | number                                                            |

- Example request body

```json
{
  "name": "Gallifrey",
  "au_from_sun": 7.5,
  "type": "rock"
},
```

- Example response:

```json
{
  "planet": {
    "planet_id": 9,
    "name": "Gallifrey",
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
    "name": "Mercury",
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
