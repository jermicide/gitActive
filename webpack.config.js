const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: {
    CommitVelocity: './src/widgets/CommitVelocity/index.tsx',
    TeamActivity: './src/widgets/TeamActivity/index.tsx',
    PullRequestStats: './src/widgets/PullRequestStats/index.tsx'
  },
  output: {
    path: path.resolve(__dirname, 'dist/widgets'),
    filename: '[name]/[name].js',
    clean: true
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx']
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  externals: {
    'react': 'React',
    'react-dom': 'ReactDOM',
    'prop-types': 'PropTypes'
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/widgets/CommitVelocity/CommitVelocity.html',
      filename: 'CommitVelocity/CommitVelocity.html',
      chunks: ['CommitVelocity']
    }),
    new HtmlWebpackPlugin({
      template: './src/widgets/TeamActivity/TeamActivity.html',
      filename: 'TeamActivity/TeamActivity.html',
      chunks: ['TeamActivity']
    }),
    new HtmlWebpackPlugin({
      template: './src/widgets/PullRequestStats/PullRequestStats.html',
      filename: 'PullRequestStats/PullRequestStats.html',
      chunks: ['PullRequestStats']
    })
  ]
};
