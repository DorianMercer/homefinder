var T = require('../actions').types;

function listings(state, action) {
    state = state || { items: [] };
    switch (action.type) {
        case T.LOAD_LISTINGS: return { items: action.items };
        default: return state;
    }
}

module.exports = listings;
