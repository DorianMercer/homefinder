var assert = require('assert');
var selectors = require('../src/store/selectors');

var state = {
    listings: { items: [
        { id: 1, price: 450000, beds: 3, type: 'house' },
        { id: 2, price: 320000, beds: 2, type: 'condo' },
        { id: 3, price: 615000, beds: 4, type: 'house' }
    ] },
    filters: { maxPrice: 500000, minBeds: 0, type: 'any', sort: 'price-asc' },
    favorites: [2]
};

var r = selectors.selectFilteredListings(state);
assert.strictEqual(r.length, 2);              // 615k filtered out
assert.strictEqual(r[0].id, 2);               // cheapest first
state.filters.type = 'house';
assert.strictEqual(selectors.selectFilteredListings(state).length, 1);
assert.ok(selectors.isFavorite(state, 2));
console.log('selectors ok');
