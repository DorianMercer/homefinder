# Architecture

React presentational pages connected to a Redux store via react-redux.
The store splits into `listings`, `filters` and `favorites` reducers; the
`selectFilteredListings` selector derives the visible list (filter + sort).
Store logic is plain CommonJS and unit-tested without React.
