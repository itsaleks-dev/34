const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const isProd = process.env.NODE_ENV === 'production';

module.exports = {
    entry: './src/index.js',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: isProd
            ? 'assets/js/[name].[contenthash:8].js'
            : 'assets/js/[name].js',
        assetModuleFilename: 'assets/[hash][ext][query]',
        clean: true
    },
    module: {
        rules: [
            // SCSS + CSS
            {
                test: /\.s?css$/i,
                use: [
                    isProd ? MiniCssExtractPlugin.loader : 'style-loader',
                    'css-loader',
                    {
                        loader: 'postcss-loader',
                        options: { postcssOptions: { plugins: [require('autoprefixer')] } }
                    },
                    'sass-loader'
                ]
            },
            // Шрифти
            {
                test: /\.(woff2?|ttf|otf|eot)$/i,
                type: 'asset/resource',
                generator: { filename: 'assets/fonts/[name].[hash:8][ext]' }
            },
            // Зображення
            {
                test: /\.(png|jpe?g|gif|svg|webp)$/i,
                type: 'asset/resource',
                generator: { filename: 'assets/images/[name].[hash:8][ext]' }
            }
        ]
    },
    plugins: [
        new HtmlWebpackPlugin({ template: './src/index.html' }),
        new MiniCssExtractPlugin({
            filename: isProd
                ? 'assets/css/[name].[contenthash:8].css'
                : 'assets/css/[name].css'
        })
    ],
    devServer: {
        static: path.resolve(__dirname, 'dist'),
        port: 5173,
        open: true,
        hot: true
    },
    performance: {
        hints: false,
        maxAssetSize: 1000000, // 1 MB
        maxEntrypointSize: 1000000
    },
};