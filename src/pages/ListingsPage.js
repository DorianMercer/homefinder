var React = require('react');
var connect = require('react-redux').connect;
var ListingCard = require('../components/ListingCard');
var FilterBar = require('../components/FilterBar');
var selectors = require('../store/selectors');
var actions = require('../store/actions');

function ListingsPage(props) {
    return React.createElement('div', { className: 'page' },
        React.createElement(FilterBar, { filters: props.filters, actions: props }),
        React.createElement('div', { className: 'grid' },
            props.listings.map(function (l) {
                return React.createElement(ListingCard, {
                    key: l.id, listing: l, favorite: props.favorites.indexOf(l.id) >= 0,
                    onToggleFavorite: props.toggleFavorite
                });
            })));
}

module.exports = connect(
    function (state) { return { listings: selectors.selectFilteredListings(state), filters: state.filters, favorites: state.favorites }; },
    actions
)(ListingsPage);
