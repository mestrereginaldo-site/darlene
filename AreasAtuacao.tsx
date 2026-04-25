@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --gold-primary: #c8a96e;
  --gold-light: #e0c99a;
  --gold-dark: #a6884d;
  --gold-accent: #d4b87a;
  --navy-deep: #0a1628;
  --navy-mid: #0f1d32;
  --navy-light: #162544;
  --navy-card: #0d1e3c;
  --cream-bg: #faf8f4;
  --cream-warm: #f5f0e8;
  --text-cream: #f0ebe0;
  --text-cream-muted: rgba(240, 235, 224, 0.65);
  --text-navy: #0a1628;
  --text-navy-muted: rgba(10, 22, 40, 0.65);
  --border-gold: rgba(200, 169, 110, 0.3);
  --border-gold-hover: rgba(200, 169, 110, 0.6);
  --font-display: 'Playfair Display', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-body);
  color: var(--text-navy);
  background-color: var(--cream-bg);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
}

::selection {
  background-color: var(--gold-primary);
  color: var(--navy-deep);
}

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--navy-deep);
}

::-webkit-scrollbar-thumb {
  background: var(--gold-primary);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--gold-light);
}

@layer base {
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-display);
    font-weight: 500;
    letter-spacing: -0.02em;
  }
}

@layer components {
  .gold-shimmer {
    background: linear-gradient(
      120deg,
      var(--gold-primary) 0%,
      var(--gold-light) 25%,
      var(--gold-accent) 50%,
      var(--gold-light) 75%,
      var(--gold-primary) 100%
    );
    background-size: 200% 100%;
    -webkit-background-clip: text;
    background-clip: text;
  }

  .gold-border {
    border: 1px solid var(--border-gold);
    transition: border-color 0.4s ease;
  }

  .gold-border:hover {
    border-color: var(--border-gold-hover);
  }

  .btn-primary {
    background-color: var(--gold-primary);
    color: var(--navy-deep);
    padding: 16px 40px;
    font-family: var(--font-display);
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.05em;
    border: none;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .btn-primary:hover {
    background-color: var(--gold-light);
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(200, 169, 110, 0.35);
  }

  .btn-outline {
    background-color: transparent;
    color: var(--gold-primary);
    padding: 14px 36px;
    font-family: var(--font-display);
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.05em;
    border: 1.5px solid var(--gold-primary);
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .btn-outline:hover {
    background-color: var(--gold-primary);
    color: var(--navy-deep);
    transform: translateY(-2px);
  }

  .card-hover {
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .card-hover:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 60px rgba(10, 22, 40, 0.2);
  }

  .section-navy {
    background-color: var(--navy-deep);
    color: var(--text-cream);
  }

  .section-cream {
    background-color: var(--cream-bg);
    color: var(--text-navy);
  }

  .input-field {
    width: 100%;
    padding: 16px 20px;
    background-color: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--border-gold);
    color: var(--text-cream);
    font-family: var(--font-body);
    font-size: 15px;
    outline: none;
    transition: all 0.3s ease;
  }

  .input-field:focus {
    border-color: var(--gold-primary);
    background-color: rgba(200, 169, 110, 0.05);
  }

  .input-field::placeholder {
    color: var(--text-cream-muted);
  }
}

@layer utilities {
  .text-gold {
    color: var(--gold-primary);
  }

  .bg-navy {
    background-color: var(--navy-deep);
  }

  .bg-navy-mid {
    background-color: var(--navy-mid);
  }

  .bg-cream {
    background-color: var(--cream-bg);
  }

  .border-gold {
    border-color: var(--border-gold);
  }

  .font-display {
    font-family: var(--font-display);
  }

  .font-body {
    font-family: var(--font-body);
  }
}
