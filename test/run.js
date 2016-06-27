var fs = require('fs'), path = require('path');
fs.readdirSync(__dirname).filter(function (f) { return /\.test\.js$/.test(f); }).sort()
    .forEach(function (f) { require(path.join(__dirname, f)); });
console.log('all tests passed');
