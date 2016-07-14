var React = require('react');

module.exports = function ListingDetail(props) {
    var l = props.listing;
    return React.createElement('div', { className: 'detail' },
        React.createElement('div', { className: 'gallery', style: { background: l.color } }),
        React.createElement('div', { className: 'price' }, '$' + l.price.toLocaleString()),
        React.createElement('div', { className: 'addr' }, l.address),
        React.createElement('p', null, l.description));
};
