import defaultTheme from 'tailwindcss/defaultTheme';
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			fontFamily: {
				sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', ...defaultTheme.fontFamily.sans],
				mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', ...defaultTheme.fontFamily.mono],
			},
			colors: {
				canvas: '#F3F5F9',
				card: '#FFFFFF',
				ink: '#0F172A',
				body: '#334155',
				muted: '#64748B',
				line: '#CBD5E1',
				night: '#0B0F17',
				nightCard: '#131A26',
				nightAlt: '#1C2536',
				nightLine: '#263248',
				accent: {
					DEFAULT: '#1D4ED8',
					hover: '#1E40AF',
				},
				primary: '#0B0F17',
				secondary: '#131A26',
				tertiary: '#1C2536',
			},
		},
	},
	plugins: [typography],
}
