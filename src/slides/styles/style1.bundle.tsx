// src/slides/styles/style1.bundle.tsx
export const style1 = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    backgroundColor: '#ffffff',
    textAlign: 'center' as const,
    fontFamily: "'Nunito Sans', sans-serif", // picks up global font
  },
  title: {
    fontSize: '3rem',
    fontWeight: 700,
    color: '#4E84C4', // heading color
  },
  subtitle: {
    marginTop: '1rem',
    fontSize: '1.25rem',
    fontWeight: 400,
    color: '#555',
  },
};
