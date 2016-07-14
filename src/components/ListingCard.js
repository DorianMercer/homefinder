var React = require('react');

module.exports = function ListingCard(props) {
    var l = props.listing;
    return React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'photo', style: { background: l.color } },
            React.createElement('button', {
                className: 'fav' + (props.favorite ? ' on' : ''),
                onClick: function () { props.onToggleFavorite(l.id); }
            }, props.favorite ? '\u2665' : '\u2661')),
        React.createElement('div', { className: 'info' },
            React.createElement('div', { className: 'price' }, '$' + l.price.toLocaleString()),
            React.createElement('div', { className: 'addr' }, l.address),
            React.createElement('div', { className: 'meta' }, l.beds + ' bd \u00b7 ' + l.baths + ' ba \u00b7 ' + l.type)));
};
