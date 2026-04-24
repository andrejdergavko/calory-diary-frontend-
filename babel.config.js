const path = require('path');

module.exports = function (api) {
  api.cache(true);

  // eslint-disable-next-line
  const widgetDir = path.join(__dirname, 'widget') + path.sep;
  const normolizedWidgetDir = widgetDir.replace(/\\/g, '/');
  return {
    presets: [
      [
        'babel-preset-expo',
        {
          'react-compiler': {
            sources: (filename) => {
              if (!filename) {
                return false;
              }
              const normalizedFile = filename.replace(/\\/g, '/');
              return !normalizedFile.startsWith(normolizedWidgetDir);
            },
          },
        },
      ],
      'nativewind/babel',
    ],

    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],

          alias: {
            '@': './',
            'tailwind.config': './tailwind.config.js',
          },
        },
      ],
      'react-native-worklets/plugin',
    ],
  };
};
