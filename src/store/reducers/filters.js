var T = require('../actions').types;

var initial = { maxPrice: null, minBeds: 0, type: 'any', sort: 'price-asc' };

function filters(state, action) {
    state = state || initial;
    switch (action.type) {
        case T.SET_MAX_PRICE: return Object.assign({}, state, { maxPrice: action.value });
        case T.SET_MIN_BEDS: return Object.assign({}, state, { minBeds: action.value });
        case T.SET_TYPE: return Object.assign({}, state, { type: action.value });
        case T.SET_SORT: return Object.assign({}, state, { sort: action.value });
        case T.RESET_FILTERS: return initial;
        default: return state;
    }
}

module.exports = filters;
