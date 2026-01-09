import { css } from '@emotion/css';

export const userFormClasses = {
  appContainer: css({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f4f6f8',
    padding: '2rem',
    boxSizing: 'border-box',
  }),

  formCard: css({
    width: '100%',
    maxWidth: '820px',
    background: '#fff',
    padding: '1.75rem',
    borderRadius: '6px',
    boxShadow: '0 8px 20px rgba(22, 22, 22, 0.08)',

    '& .bx--form-item': {
      marginBottom: 0,
    },
  }),

  formGrid: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1rem',
    marginTop: '1rem',

    '@media (max-width: 640px)': {
      gridTemplateColumns: '1fr',
    },
  }),

  formActions: css({
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '0.75rem',
    marginTop: '1.5rem',
  }),

  bxTypeBeta: css({
    margin: '0 0 0.5rem 0',
  }),
};
