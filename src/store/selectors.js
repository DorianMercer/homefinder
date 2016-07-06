// derive the visible listings from state (filter + sort).
function selectFilteredListings(state) {
    var f = state.filters;
    var list = state.listings.items.filter(function (l) {
        if (f.maxPrice != null && l.price > f.maxPrice) { return false; }
        if (l.beds < f.minBeds) { return false; }
        if (f.type !== 'any' && l.type !== f.type) { return false; }
        return true;
    });
    var cmp = {
        'price-asc': function (a, b) { return a.price - b.price; },
        'price-desc': function (a, b) { return b.price - a.price; },
        'beds-desc': function (a, b) { return b.beds - a.beds; }
    }[f.sort] || function () { return 0; };
    return list.slice().sort(cmp);
}

module.exports = { selectFilteredListings: selectFilteredListings };
