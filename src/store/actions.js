// action types + creators
var T = {
    SET_MAX_PRICE: 'SET_MAX_PRICE',
    SET_MIN_BEDS: 'SET_MIN_BEDS',
    SET_TYPE: 'SET_TYPE',
    SET_SORT: 'SET_SORT',
    RESET_FILTERS: 'RESET_FILTERS',
    TOGGLE_FAVORITE: 'TOGGLE_FAVORITE',
    LOAD_LISTINGS: 'LOAD_LISTINGS'
};

module.exports = {
    types: T,
    setMaxPrice: function (value) { return { type: T.SET_MAX_PRICE, value: value }; },
    setMinBeds: function (value) { return { type: T.SET_MIN_BEDS, value: value }; },
    setType: function (value) { return { type: T.SET_TYPE, value: value }; },
    setSort: function (value) { return { type: T.SET_SORT, value: value }; },
    resetFilters: function () { return { type: T.RESET_FILTERS }; },
    toggleFavorite: function (id) { return { type: T.TOGGLE_FAVORITE, id: id }; },
    loadListings: function (items) { return { type: T.LOAD_LISTINGS, items: items }; }
};
