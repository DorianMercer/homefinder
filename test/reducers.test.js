var assert = require('assert');
var filters = require('../src/store/reducers/filters');
var favorites = require('../src/store/reducers/favorites');
var actions = require('../src/store/actions');

var f = filters(undefined, { type: '@@init' });
assert.strictEqual(f.sort, 'price-asc');
f = filters(f, actions.setMaxPrice(500000));
assert.strictEqual(f.maxPrice, 500000);
f = filters(f, actions.setType('condo'));
assert.strictEqual(f.type, 'condo');

var fav = favorites(undefined, { type: '@@init' });
fav = favorites(fav, actions.toggleFavorite(2));
assert.deepEqual(fav, [2]);
fav = favorites(fav, actions.toggleFavorite(2));
assert.deepEqual(fav, []);
var reset = filters(f, actions.resetFilters());
assert.strictEqual(reset.sort, 'price-asc');   // reset restores defaults
assert.strictEqual(reset.type, 'any');
console.log('reducers ok');
