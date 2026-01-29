# ⚙️ Settings & About Wireframes

> **Configuration, preferences, and application information**

## 🎯 Overview

The Settings and About views provide users with customization options and information about MythosLab. These views maintain the creative laboratory aesthetic while offering practical functionality for personalizing the writing experience.

## 📐 Settings View Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                         TOP BAR                                 │
│  Settings                 │              [Reset] [Save]         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─ SIDEBAR ──┐ ┌─ SETTINGS CONTENT ─────────────────────────┐   │
│ │            │ │                                            │   │
│ │ General    │ │              GENERAL SETTINGS              │   │
│ │ ●          │ │                                            │   │
│ │            │ │ ┌─ APPEARANCE ─────────────────────────┐   │   │
│ │ Appearance │ │ │                                      │   │   │
│ │            │ │ │ Theme: [Dark ▼] [Light] [Auto]      │   │   │
│ │ Editor     │ │ │                                      │   │   │
│ │            │ │ │ Color Scheme:                        │   │   │
│ │ Export     │ │ │ ● Midnight Purple (Default)          │   │   │
│ │            │ │ │ ○ Ocean Blue                         │   │   │
│ │ Privacy    │ │ │ ○ Forest Green                       │   │   │
│ │            │ │ │ ○ Sunset Orange                      │   │   │
│ │ About      │ │ │                                      │   │   │
│ │            │ │ │ Font Size: [●●●○○] Medium            │   │   │
│ │            │ │ │                                      │   │   │
│ │            │ │ │ Animations: [●] Enable               │   │   │
│ │            │ │ │ Sound Effects: [○] Enable            │   │   │
│ │            │ │ └──────────────────────────────────────┘   │   │
│ │            │ │                                            │   │
│ │            │ │ ┌─ LANGUAGE & REGION ─────────────────┐   │   │
│ │            │ │ │                                      │   │   │
│ │            │ │ │ Language: [English ▼]               │   │   │
│ │            │ │ │ Date Format: [MM/DD/YYYY ▼]         │   │   │
│ │            │ │ │ Time Format: [12 Hour ▼]            │   │   │
│ │            │ │ │                                      │   │   │
│ │            │ │ └──────────────────────────────────────┘   │   │
│ │            │ │                                            │   │
│ └────────────┘ └────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## ⚙️ Settings Categories

### **1. General Settings**
```
┌─ GENERAL SETTINGS ─────────────────────────────────────────────┐
│                                                                │
│ ┌─ STARTUP ──────────────────────────────────────────────────┐ │
│ │ Default View: [Corkboard ▼]                               │ │
│ │ Auto-load Last Story: [●] Enable                          │ │
│ │ Show Welcome Screen: [○] Enable                           │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                │
│ ┌─ AUTO-SAVE ────────────────────────────────────────────────┐ │
│ │ Auto-save Interval: [●●●○○] 5 minutes                     │ │
│ │ Local Backup: [●] Enable                                  │ │
│ │ Backup Retention: [7 days ▼]                             │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                │
│ ┌─ NOTIFICATIONS ────────────────────────────────────────────┐ │
│ │ Save Confirmations: [●] Show                              │ │
│ │ Error Alerts: [●] Show                                    │ │
│ │ Tips & Hints: [○] Show                                    │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

### **2. Editor Settings**
```
┌─ EDITOR SETTINGS ──────────────────────────────────────────────┐
│                                                                │
│ ┌─ WRITING ENVIRONMENT ──────────────────────────────────────┐ │
│ │ Focus Mode: [○] Enable distraction-free writing           │ │
│ │ Word Count: [●] Show in real-time                         │ │
│ │ Character Count: [○] Show in real-time                    │ │
│ │ Reading Time: [●] Estimate reading time                   │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                │
│ ┌─ TEXT FORMATTING ──────────────────────────────────────────┐ │
│ │ Font Family: [Playfair Display ▼]                        │ │
│ │ Font Size: [●●●○○] 16px                                   │ │
│ │ Line Height: [●●●○○] 1.6                                  │ │
│ │ Text Width: [●●●○○] 65 characters                         │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                │
│ ┌─ SPELL CHECK & GRAMMAR ────────────────────────────────────┐ │
│ │ Spell Check: [●] Enable                                   │ │
│ │ Grammar Check: [○] Enable                                 │ │
│ │ Auto-correct: [○] Enable                                  │ │
│ │ Dictionary: [English (US) ▼]                             │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

### **3. Export Settings**
```
┌─ EXPORT SETTINGS ──────────────────────────────────────────────┐
│                                                                │
│ ┌─ DEFAULT FORMATS ──────────────────────────────────────────┐ │
│ │ Primary Format: [JSON ▼]                                  │ │
│ │ Include Metadata: [●] Character info, timeline            │ │
│ │ Include Comments: [○] Author notes and comments           │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                │
│ ┌─ FILE NAMING ──────────────────────────────────────────────┐ │
│ │ Pattern: [Story Title - Date ▼]                          │ │
│ │ Date Format: [YYYY-MM-DD ▼]                              │ │
│ │ Auto-increment: [●] Add version numbers                   │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                │
│ ┌─ CLOUD STORAGE (Future) ───────────────────────────────────┐ │
│ │ Auto-sync: [○] Enable cloud synchronization              │ │
│ │ Provider: [Google Drive ▼]                               │ │
│ │ Sync Frequency: [Real-time ▼]                            │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

## 📋 About View Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                         TOP BAR                                 │
│  About MythosLab          │                                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│                        ABOUT CONTENT                            │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │                                                             │ │
│ │                    🪶 MythosLab                             │ │
│ │                                                             │ │
│ │                  Weave Your Legend                          │ │
│ │                                                             │ │
│ │                    Version 1.0.0                           │ │
│ │                                                             │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─ DESCRIPTION ──────────────────────────────────────────────┐ │
│ │                                                            │ │
│ │ A storytelling platform where ideas are tested,           │ │
│ │ narratives are refined, and meaning is deliberately       │ │
│ │ constructed. Designed as a creative laboratory,           │ │
│ │ MythosLab empowers writers, journalists, educators,       │ │
│ │ and thinkers to experiment with storytelling.             │ │
│ │                                                            │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─ FEATURES ─────────────────────────────────────────────────┐ │
│ │                                                            │ │
│ │ ✨ Visual story organization with corkboard view          │ │
│ │ ⏱️ Timeline management for complex narratives             │ │
│ │ 👥 Character development and relationship mapping         │ │
│ │ 💾 Local storage with export/import capabilities          │ │
│ │ 🎨 Glass-morphism design with dark mode support           │ │
│ │ 📱 Responsive design for all devices                      │ │
│ │                                                            │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─ CREDITS ──────────────────────────────────────────────────┐ │
│ │                                                            │ │
│ │ Created by: Bambang Hutagalung                            │ │
│ │ Design: Glass-morphism with mystical aesthetics           │ │
│ │ Icons: Phosphor Icons                                      │ │
│ │ Fonts: Cinzel, Playfair Display, Inter                   │ │
│ │                                                            │ │
│ │ Built with: HTML5, CSS3, Vanilla JavaScript               │ │
│ │ Storage: localStorage with File System Access API         │ │
│ │                                                            │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─ LINKS ────────────────────────────────────────────────────┐ │
│ │                                                            │ │
│ │ [📖 Documentation] [🐛 Report Bug] [💡 Feature Request]   │ │
│ │                                                            │ │
│ │ [🌟 GitHub Repository] [📧 Contact Developer]             │ │
│ │                                                            │ │
│ │ [📄 Privacy Policy] [📋 Terms of Service]                 │ │
│ │                                                            │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 🎨 Visual Design Elements

### **Settings Panel Styling**
```css
/* Settings panel concept */
.settings-panel {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
}

.settings-section {
  border-left: 3px solid var(--accent-primary);
  padding-left: 1rem;
  margin-bottom: 2rem;
}
```

### **Toggle Switch Design**
```
┌─ TOGGLE SWITCH ────────────────────────────────────────────────┐
│                                                                │
│ Setting Name: [●────○] Enabled                                │
│                                                                │
│ ● Active (Purple)                                              │
│ ○ Inactive (Gray)                                              │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

### **Slider Controls**
```
┌─ SLIDER CONTROL ───────────────────────────────────────────────┐
│                                                                │
│ Font Size: [●●●○○] Medium (16px)                              │
│                                                                │
│ ●●●○○ = 3/5 = Medium setting                                  │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

## 🔄 Interactions & Behaviors

### **Settings Navigation**
1. **Sidebar Navigation**: Click categories to switch panels
2. **Auto-save**: Settings save automatically on change
3. **Reset Options**: Reset individual sections or all settings
4. **Import/Export**: Backup and restore settings

### **Setting Types**
- **Toggle Switches**: Binary on/off settings
- **Dropdown Menus**: Multiple choice options
- **Sliders**: Range-based settings (font size, intervals)
- **Text Inputs**: Custom values (file naming patterns)

### **Validation & Feedback**
- **Real-time Preview**: See changes immediately
- **Validation Messages**: Clear error messages for invalid inputs
- **Confirmation Dialogs**: For destructive actions (reset settings)

## 📱 Responsive Adaptations

### **Desktop Settings**
- **Two-column layout** with sidebar navigation
- **Detailed settings panels** with full descriptions
- **Hover states** for interactive elements

### **Tablet Settings**
- **Collapsible sidebar** with touch-friendly navigation
- **Simplified panels** with essential settings
- **Touch-optimized controls** (larger toggle switches)

### **Mobile Settings**
- **Single-column layout** with section headers
- **Bottom sheet** for complex setting panels
- **Gesture-based navigation** between sections

## 🎯 Advanced Settings Features

### **Theme Customization**
```
┌─ CUSTOM THEME BUILDER ─────────────────────────────────────────┐
│                                                                │
│ Primary Color: [#8b5cf6] ████████                             │
│ Secondary Color: [#ec4899] ████████                           │
│ Background: [#0f0c13] ████████                                │
│ Text Color: [#f3f4f6] ████████                                │
│                                                                │
│ Preview:                                                       │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ Sample card with your custom colors                     │   │
│ │ This is how your theme will look                        │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                │
│ [Save Theme] [Reset to Default] [Export Theme]                │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

### **Keyboard Shortcuts**
```
┌─ KEYBOARD SHORTCUTS ───────────────────────────────────────────┐
│                                                                │
│ File Operations:                                               │
│ • Ctrl+N: New Story                                           │
│ • Ctrl+O: Open Story                                          │
│ • Ctrl+S: Quick Save                                          │
│ • Ctrl+Shift+S: Save As                                       │
│                                                                │
│ Navigation:                                                    │
│ • Ctrl+1: Corkboard View                                      │
│ • Ctrl+2: Timeline View                                       │
│ • Ctrl+3: Characters View                                     │
│ • Ctrl+4: Settings                                            │
│                                                                │
│ Editing:                                                       │
│ • Ctrl+Enter: New Scene                                       │
│ • Ctrl+D: Duplicate Scene                                     │
│ • Delete: Delete Selected                                     │
│                                                                │
│ [Customize Shortcuts]                                         │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

### **Data Management**
```
┌─ DATA MANAGEMENT ──────────────────────────────────────────────┐
│                                                                │
│ Storage Usage: [████████░░] 8.2 MB / 50 MB                   │
│                                                                │
│ Stories: 12 stories, 156 scenes                               │
│ Characters: 45 characters across all stories                  │
│ Last Backup: 2 hours ago                                      │
│                                                                │
│ [Export All Data] [Import Data] [Clear All Data]              │
│                                                                │
│ ⚠️ Warning: Clear All Data cannot be undone                   │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

## 🎯 Success Metrics

### **Usability Goals**
- **Easy customization**: Users can personalize their experience
- **Clear organization**: Settings are logically grouped
- **Non-destructive**: Safe defaults with easy reset options

### **Accessibility Goals**
- **Keyboard navigation**: Full keyboard accessibility
- **Screen reader support**: Proper ARIA labels and descriptions
- **High contrast options**: Accessibility-friendly color schemes

### **Performance Goals**
- **Fast settings load**: Settings panel opens instantly
- **Smooth animations**: 60fps transitions and interactions
- **Minimal storage**: Efficient settings storage format

---

**Next**: [High-Fidelity Mockups](../high-fidelity/01-design-system.md)

