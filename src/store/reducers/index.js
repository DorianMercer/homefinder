var combineReducers = require('redux').combineReducers;

module.exports = combineReducers({
    listings: require('./listings'),
    filters: require('./filters'),
    favorites: require('./favorites')
});
