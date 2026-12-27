// Shared Tailwind Play CDN theme for the Stitch design reference.
// This file is for the HTML mockups only; production uses Tailwind in Next.js.
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'on-secondary': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
        'tertiary': '#000000',
        'surface-tint': '#5f5e5e',
        'primary-fixed': '#e5e2e1',
        'on-surface-variant': '#444748',
        'surface-container-high': '#e8e8e8',
        'on-surface': '#1a1c1c',
        'on-primary-fixed': '#1c1b1b',
        'outline-variant': '#c4c7c7',
        'background': '#f9f9f9',
        'on-primary-fixed-variant': '#474646',
        'tertiary-fixed-dim': '#cac6c3',
        'on-secondary-fixed-variant': '#484646',
        'surface-variant': '#e2e2e2',
        'outline': '#747878',
        'on-tertiary-fixed-variant': '#484645',
        'secondary-fixed-dim': '#c9c6c5',
        'surface-dim': '#dadada',
        'on-primary': '#ffffff',
        'surface-container': '#eeeeee',
        'surface-container-highest': '#e2e2e2',
        'on-background': '#1a1c1c',
        'primary-container': '#1c1b1b',
        'primary': '#000000',
        'on-tertiary-fixed': '#1d1b1a',
        'inverse-on-surface': '#f0f1f1',
        'surface-bright': '#f9f9f9',
        'tertiary-fixed': '#e6e1df',
        'inverse-primary': '#c8c6c5',
        'on-secondary-fixed': '#1c1b1b',
        'secondary': '#5f5e5e',
        'secondary-fixed': '#e5e2e1',
        'tertiary-container': '#1d1b1a',
        'surface-container-low': '#f3f3f4',
        'inverse-surface': '#2f3131',
        'surface': '#f9f9f9',
        'on-primary-container': '#858383',
        'on-error': '#ffffff',
        'primary-fixed-dim': '#c8c6c5',
        'secondary-container': '#e5e2e1',
        'surface-container-lowest': '#ffffff',
        'error': '#ba1a1a',
        'on-tertiary-container': '#868381',
        'on-tertiary': '#ffffff'
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px'
      },
      spacing: {
        margin: '1.5rem',
        'space-xs': '0.25rem',
        'space-xl': '2.5rem',
        'space-sm': '0.5rem',
        'space-lg': '1.5rem',
        gutter: '1.5rem',
        'space-md': '1rem'
      },
      fontFamily: {
        'label-md': ['Inter'],
        'title-md': ['Inter'],
        'headline-lg': ['Inter'],
        'headline-md': ['Inter'],
        'label-sm': ['Inter'],
        'headline-sm': ['Inter'],
        'headline-lg-mobile': ['Inter'],
        'body-md': ['Inter'],
        'body-lg': ['Inter'],
        'body-sm': ['Inter']
      },
      fontSize: {
        'label-md': ['13px', { lineHeight: '18px', fontWeight: '500' }],
        'title-md': ['18px', { lineHeight: '26px', fontWeight: '600' }],
        'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.015em', fontWeight: '700' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.01em', fontWeight: '500' }],
        'headline-sm': ['20px', { lineHeight: '28px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'headline-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.02em', fontWeight: '700' }],
        'body-md': ['15px', { lineHeight: '24px', fontWeight: '400' }],
        'body-lg': ['18px', { lineHeight: '30px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '20px', fontWeight: '400' }]
      }
    }
  }
};
