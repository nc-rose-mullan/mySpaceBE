# Space API for FE routing lectures

This is an express server with a psql database created for the routing and posting lectures.

## Hosting

- The express server is hosted on Heroku [here](https://space-facts.herokuapp.com/api). It will _not_ automatically deploy yet so you will need to push any changes to `heroku master` branch.
- The Heroku app is owned by Izzi's account, but will be transferred to the `dev-team` account once the account has been authorised with a credit card.
- The database is also hosted on Heroku. **CHECK**
- The production `DB_URL` can be found in the Heroku app's environment variables. **CHECK**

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
| mean_diameter_miles | not required | string ??? **check**                                              |
| fun_fact            | not required | string                                                            |
| mean_temp_c         | not required | string ??? **check**                                              |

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
