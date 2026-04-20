export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                soft: '0 20px 60px -24px rgba(40, 33, 26, 0.35)',
            },
            colors: {
                sand: {
                    50: '#fbf8f1',
                    100: '#f5eedf',
                    200: '#eadcbe',
                    300: '#dcc89b',
                    400: '#d0b57b',
                    500: '#bc9352',
                    600: '#9d6f38',
                    700: '#815832',
                    800: '#68472b',
                    900: '#573c26',
                },
                ink: {
                    50: '#f6f6f2',
                    100: '#e7e5dc',
                    200: '#cfcbbd',
                    300: '#b0ab98',
                    400: '#8e8979',
                    500: '#70695c',
                    600: '#595245',
                    700: '#403b31',
                    800: '#2b2821',
                    900: '#1c1a16',
                },
            },
        },
    },
    plugins: [],
};
