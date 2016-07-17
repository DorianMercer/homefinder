# homefinder

A property-listings browser built with React and Redux: filter by price, bedrooms
and type, sort results, view listing details and save favourites.

## Stack
React 15, Redux 3, webpack + Babel. The store (reducers and the filter/sort
selector) is plain CommonJS and is unit tested on Node.

## Develop

    npm install
    npm start        # webpack-dev-server
    npm test         # node test/run.js

## Structure

```
src/
  store/
    actions.js
    reducers/{filters,favorites,listings,index}.js
    selectors.js
  components/{ListingCard,FilterBar,Rating}.js
  pages/{ListingsPage,ListingDetail,FavoritesPage}.js
  index.js
public/   index.html, styles
test/     node tests for the store
```

## Screenshots

| Listings | Detail |
| --- | --- |
| ![listings](docs/screenshots/listings.png) | ![detail](docs/screenshots/detail.png) |

| Filters | Favorites |
| --- | --- |
| ![filters](docs/screenshots/filters.png) | ![favorites](docs/screenshots/favorites.png) |
