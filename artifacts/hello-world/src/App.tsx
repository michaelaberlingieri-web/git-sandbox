import { useState } from 'react';

const COLORS = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#22c55e', // green
  '#f97316', // orange
  '#a855f7', // purple
  '#ec4899', // pink
  '#14b8a6', // teal
  '#eab308', // yellow
];

function App() {
  const [colorIndex, setColorIndex] = useState(0);

  function handleClick() {
    setColorIndex((i) => (i + 1) % COLORS.length);
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'sans-serif',
        background: '#f9fafb',
        gap: '2rem',
      }}
    >
      <h1 style={{ fontSize: '3rem', margin: 0, color: '#111827' }}>
        Hello World
      </h1>
      <button
        onClick={handleClick}
        style={{
          backgroundColor: COLORS[colorIndex],
          color: '#fff',
          border: 'none',
          borderRadius: '0.5rem',
          padding: '0.75rem 2rem',
          fontSize: '1.125rem',
          cursor: 'pointer',
          transition: 'background-color 0.3s ease',
        }}
      >
        Change Color
      </button>
    </div>
  );
}

export default App;
