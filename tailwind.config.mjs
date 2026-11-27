import defaultTheme from 'tailwindcss/defaultTheme';
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			fontFamily: {
				sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"PingFang SC"', '"Noto Sans SC"', ...defaultTheme.fontFamily.sans],
				serif: ['Georgia', '"Noto Serif SC"', '"Songti SC"', ...defaultTheme.fontFamily.serif],
				mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', ...defaultTheme.fontFamily.mono],
			},
			colors: {
				paper: '#F6F5F0',
				surface: '#FDFCF9',
				sunk: '#ECEAE2',
				ink: '#121417',
				muted: '#555B66',
				subtle: '#868C98',
				rule: '#DCD9D0',
				night: '#0D0F12',
				nightSurface: '#13161B',
				nightRule: '#242933',
				accent: {
					DEFAULT: '#1E2BD7',
					hover: '#1721B0',
					dark: '#8B95FF',
				},
				primary: '#0D0F12',
				secondary: '#13161B',
				tertiary: '#1A1E26',
			},
		},
	},
	plugins: [typography],
}
