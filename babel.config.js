module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@': './src',
          '@/components': './src/components',
          '@/screens': './src/screens',
          '@/navigation': './src/navigation',
          '@/store': './src/store',
          '@/types': './src/types',
          '@/utils': './src/utils',
          '@/constants': './src/constants',
        },
      },
    ],
    'react-native-reanimated/plugin',
  ],
};