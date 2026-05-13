module.exports = function override(config) {
  // This tells webpack to ignore source map warnings from lightgallery
  config.ignoreWarnings = [
    /Failed to parse source map/,
  ];
  return config;
};

// module.exports = {
//   webpack: function(config) {
//     config.ignoreWarnings = [/Failed to parse source map/];
//     return config;
//   }
// };