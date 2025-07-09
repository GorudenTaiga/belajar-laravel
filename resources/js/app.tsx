import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { initializeTheme } from './hooks/use-appearance';

import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider } from '@mui/material/styles';

import type {} from '@mui/x-data-grid/themeAugmentation';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

const darkTheme = createTheme({
    palette: {
        mode: 'dark', // INI KUNCI UTAMANYA!
        // Anda juga bisa mengkustomisasi warna background untuk Paper dan DataGrid
        // jika ingin warna yang lebih spesifik daripada default dark mode
        background: {
            default: '#121212', // Background default untuk aplikasi (body)
            paper: '#1d1d1d', // Background untuk Paper, Card, dll.
        },
    },
    // Kustomisasi spesifik untuk DataGrid di dark mode (opsional, tapi disarankan untuk kontrol penuh)
    components: {
        MuiDataGrid: {
            styleOverrides: {
                root: {
                    backgroundColor: '#212121', // Contoh: Warna background DataGrid di dark mode
                    color: 'white',
                },
                columnHeaders: {
                    backgroundColor: '#333',
                    color: 'white',
                },
                cell: {
                    color: 'white',
                },
                footerContainer: {
                    backgroundColor: '#333',
                    color: 'white',
                },
                // Anda bisa menambahkan kustomisasi untuk elemen lain di DataGrid
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundColor: '#1d1d1d', // Pastikan Paper juga mengikuti warna dark mode
                },
            },
        },
    },
});

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => resolvePageComponent(`./pages/${name}.tsx`, import.meta.glob('./pages/**/*.tsx')),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <ThemeProvider theme={darkTheme}>
                <CssBaseline /> {/* Penting untuk menerapkan gaya dasar, termasuk warna background body */}
                {/* Komponen aplikasi Anda */}
                <App {...props} />
            </ThemeProvider>,
        );
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();
