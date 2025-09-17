module.exports = function(api) {
    api.cache(true);
    return {
      presets: ['babel-preset-expo'],
      plugins: [
        // This is the plugin for react-native-dotenv
        'module:react-native-dotenv',
      ],
    };
  };