var React = require('react');
var connect = require('react-redux').connect;
var ListingCard = require('../components/ListingCard');
var actions = require('../store/actions');

function FavoritesPage(props) {
    return React.createElement('div', { className: 'grid' },
        props.listings.filter(function (l) { return props.favorites.indexOf(l.id) >= 0; })
            .map(function (l) {
                return React.createElement(ListingCard, { key: l.id, listing: l, favorite: true, onToggleFavorite: props.toggleFavorite });
            }));
}

module.exports = connect(
    function (state) { return { listings: state.listings.items, favorites: state.favorites }; },
    actions
)(FavoritesPage);
