var T = require('../actions').types;

function favorites(state, action) {
    state = state || [];
    switch (action.type) {
        case T.TOGGLE_FAVORITE:
            return state.indexOf(action.id) >= 0
                ? state.filter(function (id) { return id !== action.id; })
                : state.concat([action.id]);
        default: return state;
    }
}

module.exports = favorites;
