var React = require('react');

module.exports = function FilterBar(props) {
    var f = props.filters, a = props.actions;
    return React.createElement('div', { className: 'filterbar' },
        React.createElement('select', { value: f.type, onChange: function (e) { a.setType(e.target.value); } },
            ['any', 'house', 'condo', 'townhouse'].map(function (t) {
                return React.createElement('option', { key: t, value: t }, t);
            })),
        React.createElement('input', {
            type: 'number', placeholder: 'Max price', value: f.maxPrice || '',
            onChange: function (e) { a.setMaxPrice(Number(e.target.value) || null); }
        }),
        React.createElement('select', { value: f.sort, onChange: function (e) { a.setSort(e.target.value); } },
            React.createElement('option', { value: 'price-asc' }, 'Price: low to high'),
            React.createElement('option', { value: 'price-desc' }, 'Price: high to low'),
            React.createElement('option', { value: 'beds-desc' }, 'Most bedrooms')));
};
