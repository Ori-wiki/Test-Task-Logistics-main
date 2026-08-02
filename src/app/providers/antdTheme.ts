import type { ThemeConfig } from 'antd';

export const antdTheme: ThemeConfig = {
	token: {
		colorPrimary: '#256d63',
		colorInfo: '#256d63',
		colorSuccess: '#21804f',
		colorSuccessBg: '#eefaf4',
		colorSuccessBgHover: '#d9f2e7',
		colorSuccessBorder: '#b8e4d0',
		colorWarning: '#b75e1f',
		colorWarningBg: '#fff7ed',
		colorWarningBgHover: '#ffedd5',
		colorWarningBorder: '#fed7aa',
		colorError: '#c2413a',
		colorErrorBg: '#fff1f0',
		colorErrorBorder: '#ffc8c3',
		colorText: '#20262d',
		colorTextSecondary: '#63717d',
		colorBorder: '#d9e0e6',
		colorBgLayout: '#f4f6f3',
		colorBgContainer: '#ffffff',
		borderRadius: 6,
		controlHeight: 38,
		boxShadowSecondary:
			'0 1px 0 rgba(32, 38, 45, 0.06), 0 10px 26px rgba(32, 38, 45, 0.08)',
		boxShadowTertiary:
			'0 1px 2px rgba(32, 38, 45, 0.05), 0 14px 30px rgba(32, 38, 45, 0.07)',
	},
	components: {
		Layout: {
			headerBg: '#20312f',
			headerHeight: 68,
			headerPadding: '0 28px',
			bodyBg: '#f4f6f3',
		},
		Card: {
			borderRadiusLG: 8,
			paddingLG: 18,
		},
		Tag: {
			defaultBg: '#f6f1e8',
			borderRadiusSM: 4,
		},
		Button: {
			borderRadius: 6,
			controlHeight: 38,
		},
		Select: {
			controlHeight: 38,
		},
		Input: {
			controlHeight: 38,
		},
		DatePicker: {
			controlHeight: 38,
		},
	},
};
