var React = require('react');
var ReactDOM = require('react-dom');
var Provider = require('react-redux').Provider;
var createStore = require('redux').createStore;
var rootReducer = require('./store/reducers');
var actions = require('./store/actions');
var ListingsPage = require('./pages/ListingsPage');
var sample = require('./sample-data');

var store = createStore(rootReducer);
store.dispatch(actions.loadListings(sample));

ReactDOM.render(
    React.createElement(Provider, { store: store }, React.createElement(ListingsPage)),
    document.getElementById('root'));
