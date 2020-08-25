type:

slug: unique string
description

planets table:

planet_id: unique num
name: string
img: string
type: references planet types
au_from_sun: decimal
isEarth: boolean
primary_element
radius
hours_per_solar_day: 24
hasRings:

moons table
moon_id: unique num
name: string
planet_id: references planets table

/planets

{planets: [{
planet_id: 1,
name: mercury
img: "http://www.astronomy.com/-/media/Images/News%20and%20Observing/News/2018/03/spectra_mercury.jpg?mw=1000&mh=800"
moon_count: 0
}]}

/planet/1

{planet: {
planet_id: 1,
name: mercury
img: "http://www.astronomy.com/-/media/Images/News%20and%20Observing/News/2018/03/spectra_mercury.jpg?mw=1000&mh=800"
moon_count: 0
miles_from_sun: 36 million
type: rock
}}

--

https://apod.nasa.gov/apod/astropix.html

---

GET /api

404 - /bad-url DONE
405 - method not allowed - DONE

---

GET /api/planets

valid queries:
sort_by [au_from_sun, name, moon_count] DONE DONE ErrDone
order_direction [asc, desc] DONE ErrDone
type [rock, gas] but db + select request should deal with this DONE ErrDone

200 - ignores invalid query KEYs GOOD
404 (??) for invalid query VALUES

POST /api/planets
example post req:

```js
const newPlanet = {
  name: "planetD",
  type: "gas",
  au_from_sun: 0.6,
  img:
    "http://cosmoknowledge.com/wp-content/uploads/2017/06/A-planetary-mass-object-the-size-of-Mars-may-be-lurking-in-the-outer-solar-system.-Heather-Roper-LPL-1.jpg"
};
```

Can't be null = type, au_from_sun, name
Defaults to 0 for moon_count

200 - if they miss out img DONE
400 - if they miss out either type, au_from_sun or name DONE
400 - if wrong datatype for any keys DONE kinda (name wouldn't error)
404 - if they claim they're a type which doesn't exist DONE
200 ignores extra keys TO DO

405 - method not allowed for patch put delete DONE

---

GET /api/planets/planet_id

404 - non-existent id DONE
400 - invalid id DONE
405 - method not allowed for post put (patch?) DONE
