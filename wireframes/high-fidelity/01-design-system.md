# 🎨 MythosLab Design System

> **Visual design foundation for the creative laboratory aesthetic**

## 🌙 Color Palette

### **Primary Colors**
```css
:root {
  /* Dark Mode Foundation (Midnight Fantasy) */
  --bg-app: #0f0c13;           /* Deep midnight background */
  --bg-panel: rgba(30, 25, 35, 0.6);  /* Glass panel background */
  --bg-card: rgba(255, 255, 255, 0.03); /* Subtle card background */
  
  /* Borders & Dividers */
  --border-subtle: rgba(255, 255, 255, 0.08);    /* Soft borders */
  --border-highlight: rgba(255, 255, 255, 0.15); /* Active borders */
  
  /* Brand Colors */
  --accent-primary: #8b5cf6;    /* Mythic Purple - Primary brand */
  --accent-glow: rgba(139, 92, 246, 0.4);  /* Purple glow effect */
  --accent-secondary: #ec4899;  /* Pink/Magenta - Highlights */
  --accent-tertiary: #06b6d4;   /* Cyan - Information */
  
  /* Text Colors */
  --text-main: #f3f4f6;         /* Primary text - Light gray */
  --text-muted: #9ca3af;        /* Secondary text - Medium gray */
  --text-subtle: #6b7280;       /* Tertiary text - Dark gray */
}
```

### **Semantic Colors**
```css
:root {
  /* Status Colors */
  --success: #10b981;           /* Green - Success states */
  --warning: #f59e0b;           /* Amber - Warning states */
  --error: #ef4444;             /* Red - Error states */
  --info: --accent-tertiary;    /* Cyan - Information */
  
  /* Character Role Colors */
  --role-protagonist: #8b5cf6;  /* Purple - Main character */
  --role-antagonist: #ef4444;   /* Red - Villain */
  --role-supporting: #06b6d4;   /* Cyan - Supporting cast */
  --role-mentor: #f59e0b;       /* Gold - Wise guide */
  --role-love: #ec4899;         /* Pink - Love interest */
  --role-comic: #10b981;        /* Green - Comic relief */
}
```

### **Color Usage Guidelines**

#### **Primary Purple (#8b5cf6)**
- **Usage**: Brand elements, primary actions, active states
- **Examples**: Logo, primary buttons, active navigation, scene highlights
- **Accessibility**: WCAG AA compliant on dark backgrounds

#### **Secondary Pink (#ec4899)**
- **Usage**: Secondary actions, highlights, love/emotion themes
- **Examples**: Secondary buttons, relationship indicators, emotional scenes
- **Accessibility**: Use with caution on light backgrounds

#### **Tertiary Cyan (#06b6d4)**
- **Usage**: Information, supporting elements, character themes
- **Examples**: Info messages, supporting character indicators, timeline events

## 🔤 Typography

### **Font Families**
```css
:root {
  /* Primary Fonts */
  --font-heading: 'Cinzel', serif;        /* Elegant headings */
  --font-body: 'Playfair Display', serif; /* Readable body text */
  --font-ui: 'Inter', sans-serif;         /* Clean UI elements */
  
  /* Font Weights */
  --weight-light: 300;
  --weight-normal: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;
}
```

### **Typography Scale**
```css
/* Heading Styles */
.text-4xl { font-size: 2.25rem; line-height: 2.5rem; }    /* 36px */
.text-3xl { font-size: 1.875rem; line-height: 2.25rem; }  /* 30px */
.text-2xl { font-size: 1.5rem; line-height: 2rem; }       /* 24px */
.text-xl { font-size: 1.25rem; line-height: 1.75rem; }    /* 20px */
.text-lg { font-size: 1.125rem; line-height: 1.75rem; }   /* 18px */

/* Body Styles */
.text-base { font-size: 1rem; line-height: 1.5rem; }      /* 16px */
.text-sm { font-size: 0.875rem; line-height: 1.25rem; }   /* 14px */
.text-xs { font-size: 0.75rem; line-height: 1rem; }       /* 12px */
```

### **Typography Usage**

#### **Cinzel (Headings)**
```css
.brand-title {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: var(--weight-bold);
  color: var(--text-main);
  letter-spacing: 0.05em;
}

.section-title {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: var(--weight-semibold);
  color: var(--text-main);
}
```

#### **Playfair Display (Content)**
```css
.scene-content {
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.6;
  color: var(--text-main);
}

.character-description {
  font-family: var(--font-body);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--text-muted);
  font-style: italic;
}
```

#### **Inter (UI Elements)**
```css
.nav-button {
  font-family: var(--font-ui);
  font-size: 0.875rem;
  font-weight: var(--weight-medium);
  color: var(--text-muted);
}

.form-label {
  font-family: var(--font-ui);
  font-size: 0.75rem;
  font-weight: var(--weight-semibold);
  color: var(--text-main);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
```

## 🎭 Glass-Morphism Effects

### **Core Glass Styling**
```css
.glass-panel {
  background: var(--bg-panel);
  backdrop-filter: var(--glass-blur);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.glass-card {
  background: var(--bg-card);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
}

.glass-card:hover {
  border-color: var(--border-highlight);
  box-shadow: var(--shadow-glow);
  transform: translateY(-2px);
}
```

### **Glass Effect Variations**

#### **Sidebar Glass**
```css
.sidebar-glass {
  background: rgba(30, 25, 35, 0.8);
  backdrop-filter: blur(20px);
  border-right: 1px solid var(--border-subtle);
}
```

#### **Modal Glass**
```css
.modal-glass {
  background: rgba(15, 12, 19, 0.9);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border-highlight);
}
```

#### **Card Glass**
```css
.scene-card-glass {
  background: rgba(255, 255, 255, 0.02);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.06);
}
```

## 🎯 Component Library

### **Buttons**

#### **Primary Button**
```css
.btn-primary {
  background: linear-gradient(135deg, var(--accent-primary), #7c3aed);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-md);
  font-family: var(--font-ui);
  font-weight: var(--weight-medium);
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(139, 92, 246, 0.4);
}
```

#### **Secondary Button**
```css
.btn-secondary {
  background: var(--bg-card);
  color: var(--text-main);
  border: 1px solid var(--border-subtle);
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-md);
  font-family: var(--font-ui);
  font-weight: var(--weight-medium);
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  border-color: var(--accent-primary);
  background: rgba(139, 92, 246, 0.1);
}
```

#### **Icon Button**
```css
.btn-icon {
  background: var(--bg-card);
  color: var(--text-muted);
  border: 1px solid var(--border-subtle);
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.btn-icon:hover {
  color: var(--accent-primary);
  border-color: var(--accent-primary);
  background: rgba(139, 92, 246, 0.1);
}
```

### **Form Elements**

#### **Text Input**
```css
.input-text {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 0.75rem 1rem;
  color: var(--text-main);
  font-family: var(--font-ui);
  transition: all 0.2s ease;
}

.input-text:focus {
  outline: none;
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
}
```

#### **Toggle Switch**
```css
.toggle-switch {
  position: relative;
  width: 3rem;
  height: 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 0.75rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.toggle-switch.active {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
}

.toggle-switch::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 1.25rem;
  height: 1.25rem;
  background: white;
  border-radius: 50%;
  transition: transform 0.2s ease;
}

.toggle-switch.active::after {
  transform: translateX(1.5rem);
}
```

### **Navigation Elements**

#### **Navigation Button**
```css
.nav-btn {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: var(--text-muted);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  font-family: var(--font-ui);
  font-weight: var(--weight-medium);
  transition: all 0.2s ease;
  cursor: pointer;
}

.nav-btn:hover {
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.05);
}

.nav-btn.active {
  color: var(--accent-primary);
  background: rgba(139, 92, 246, 0.1);
  border-left: 3px solid var(--accent-primary);
}
```

## 📏 Spacing & Layout

### **Spacing Scale**
```css
:root {
  /* Spacing Scale */
  --space-xs: 0.25rem;    /* 4px */
  --space-sm: 0.5rem;     /* 8px */
  --space-md: 0.75rem;    /* 12px */
  --space-lg: 1rem;       /* 16px */
  --space-xl: 1.5rem;     /* 24px */
  --space-2xl: 2rem;      /* 32px */
  --space-3xl: 3rem;      /* 48px */
  
  /* Layout Dimensions */
  --sidebar-width: 260px;
  --header-height: 70px;
  --gap-md: 1.5rem;
  
  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-xl: 24px;
}
```

### **Layout Grid**
```css
.grid-container {
  display: grid;
  gap: var(--gap-md);
  padding: var(--space-xl);
}

/* Responsive Grid */
.scene-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--gap-md);
}

.character-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: var(--space-xl);
}
```

## 🌟 Animation & Transitions

### **Transition Timing**
```css
:root {
  /* Animation Timing */
  --transition-fast: 0.15s ease;
  --transition-normal: 0.2s ease;
  --transition-slow: 0.3s ease;
  
  /* Easing Functions */
  --ease-out-cubic: cubic-bezier(0.33, 1, 0.68, 1);
  --ease-in-out-cubic: cubic-bezier(0.65, 0, 0.35, 1);
}
```

### **Common Animations**
```css
/* Fade In */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Slide In */
@keyframes slideIn {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

/* Glow Pulse */
@keyframes glowPulse {
  0%, 100% { box-shadow: 0 0 20px rgba(139, 92, 246, 0.3); }
  50% { box-shadow: 0 0 30px rgba(139, 92, 246, 0.5); }
}

/* Hover Lift */
.hover-lift {
  transition: transform var(--transition-normal);
}

.hover-lift:hover {
  transform: translateY(-2px);
}
```

## 🎨 Visual Effects

### **Shadows**
```css
:root {
  /* Shadow System */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.2);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.3);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.4);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.5);
  
  /* Glow Effects */
  --glow-primary: 0 0 20px rgba(139, 92, 246, 0.4);
  --glow-secondary: 0 0 20px rgba(236, 72, 153, 0.4);
  --glow-success: 0 0 20px rgba(16, 185, 129, 0.4);
}
```

### **Background Patterns**
```css
/* Ambient Background */
.ambient-bg {
  background-image:
    radial-gradient(circle at 10% 20%, rgba(139, 92, 246, 0.08) 0%, transparent 40%),
    radial-gradient(circle at 80% 80%, rgba(236, 72, 153, 0.06) 0%, transparent 40%),
    radial-gradient(circle at 40% 40%, rgba(6, 182, 212, 0.04) 0%, transparent 40%);
}

/* Subtle Texture */
.texture-overlay {
  background-image: 
    repeating-linear-gradient(
      45deg,
      transparent,
      transparent 2px,
      rgba(255, 255, 255, 0.01) 2px,
      rgba(255, 255, 255, 0.01) 4px
    );
}
```

## 📱 Responsive Design Tokens

### **Breakpoints**
```css
:root {
  /* Responsive Breakpoints */
  --bp-mobile: 320px;
  --bp-tablet: 768px;
  --bp-desktop: 1024px;
  --bp-wide: 1200px;
}

/* Media Query Mixins */
@media (max-width: 767px) {
  :root {
    --sidebar-width: 100%;
    --header-height: 60px;
    --gap-md: 1rem;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  :root {
    --sidebar-width: 240px;
    --header-height: 65px;
  }
}
```

## 🎯 Accessibility

### **Focus States**
```css
.focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}

/* High Contrast Mode */
@media (prefers-contrast: high) {
  :root {
    --border-subtle: rgba(255, 255, 255, 0.3);
    --border-highlight: rgba(255, 255, 255, 0.6);
    --text-muted: #d1d5db;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### **Color Contrast Ratios**
- **Primary Text on Dark Background**: 15.8:1 (AAA)
- **Muted Text on Dark Background**: 7.2:1 (AA)
- **Primary Purple on Dark Background**: 4.8:1 (AA)
- **Secondary Pink on Dark Background**: 4.2:1 (AA)

---

**Next**: [Corkboard Mockup](02-corkboard-mockup.md)

