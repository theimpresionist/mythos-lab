# 📐 Layout Structure Wireframe

> **Overall application architecture and navigation patterns**

## 🏗️ Main Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                        MythosLab                                │
├─────────────┬───────────────────────────────────────────────────┤
│             │                                                   │
│   SIDEBAR   │                MAIN CONTENT                       │
│             │                                                   │
│ ┌─────────┐ │ ┌─────────────────────────────────────────────┐   │
│ │  LOGO   │ │ │              TOP BAR                        │   │
│ │ & BRAND │ │ │  Project Name    |    Action Buttons       │   │
│ └─────────┘ │ └─────────────────────────────────────────────┘   │
│             │                                                   │
│ ┌─────────┐ │ ┌─────────────────────────────────────────────┐   │
│ │  FILE   │ │ │                                             │   │
│ │ ACTIONS │ │ │                                             │   │
│ └─────────┘ │ │                                             │   │
│             │ │            DYNAMIC VIEW AREA                │   │
│ ┌─────────┐ │ │                                             │   │
│ │ CORKBRD │ │ │         (Content changes based on           │   │
│ │TIMELINE │ │ │          selected navigation)               │   │
│ │CHARACTR │ │ │                                             │   │
│ │SETTINGS │ │ │                                             │   │
│ │ ABOUT   │ │ │                                             │   │
│ └─────────┘ │ │                                             │   │
│             │ └─────────────────────────────────────────────┘   │
│ ┌─────────┐ │                                                   │
│ │ THEME   │ │                                                   │
│ │ TOGGLE  │ │                                                   │
│ └─────────┘ │                                                   │
└─────────────┴───────────────────────────────────────────────────┘
```

## 📏 Dimensions & Spacing

### **Desktop Layout (1200px+)**
- **Sidebar Width**: 260px (fixed)
- **Header Height**: 70px (fixed)
- **Content Area**: Remaining space (fluid)
- **Gap Between Elements**: 1.5rem (24px)

### **Responsive Breakpoints**
- **Large Desktop**: 1200px+
- **Desktop**: 992px - 1199px
- **Tablet**: 768px - 991px
- **Mobile**: 320px - 767px

## 🧭 Navigation Hierarchy

### **Primary Navigation (Sidebar)**
```
1. File Management
   ├── New Story
   ├── Open Story
   ├── Quick Save
   └── Save As

2. View Navigation
   ├── Corkboard (Default)
   ├── Timeline
   ├── Characters
   ├── Settings
   └── About

3. Utilities
   └── Theme Toggle
```

### **Secondary Navigation (Top Bar)**
```
1. Project Context
   ├── Project Name (Editable)
   └── Save Status Indicator

2. View-Specific Actions
   └── Context-sensitive buttons
```

## 🎯 Key Layout Principles

### **1. Sidebar-First Design**
- **Always visible** on desktop for quick navigation
- **Collapsible** on tablet/mobile to save space
- **Glass-morphism styling** for premium feel

### **2. Content-Centric Main Area**
- **Full-height** utilization for immersive experience
- **Flexible layout** adapts to different view types
- **Minimal chrome** to focus on content

### **3. Contextual Top Bar**
- **Project awareness** always visible
- **Action buttons** change based on current view
- **Status indicators** for save state and progress

## 📱 Responsive Behavior

### **Desktop (1200px+)**
```
┌─────────────────────────────────────────────────────────────────┐
│ [SIDEBAR - 260px] │ [MAIN CONTENT - Remaining Width]           │
└─────────────────────────────────────────────────────────────────┘
```

### **Tablet (768px - 1199px)**
```
┌─────────────────────────────────────────────────────────────────┐
│ [☰] [MAIN CONTENT - Full Width]                                │
└─────────────────────────────────────────────────────────────────┘
│ [OVERLAY SIDEBAR - 280px] │                                     │
```

### **Mobile (320px - 767px)**
```
┌─────────────────────────────────────────────────────────────────┐
│ [MAIN CONTENT - Full Width]                                     │
│                                                                 │
│ [BOTTOM NAV BAR - Fixed]                                        │
└─────────────────────────────────────────────────────────────────┘
```

## 🎨 Visual Hierarchy

### **Z-Index Layers**
1. **Base Layer (z-index: 1)**: Main content area
2. **Panel Layer (z-index: 10)**: Sidebar and top bar
3. **Modal Layer (z-index: 100)**: Dialogs and overlays
4. **Notification Layer (z-index: 1000)**: Toasts and alerts

### **Glass-Morphism Effects**
- **Sidebar**: `backdrop-filter: blur(16px)` with subtle transparency
- **Top Bar**: Matching glass effect for visual consistency
- **Cards**: Lighter glass effect for content organization

## 🔄 State Management

### **Navigation States**
- **Active View**: Highlighted in sidebar navigation
- **Loading State**: Spinner in content area during transitions
- **Empty State**: Helpful messaging when no content exists

### **Responsive States**
- **Sidebar Collapsed**: Mobile/tablet hamburger menu
- **Sidebar Expanded**: Desktop always-visible navigation
- **Bottom Navigation**: Mobile-specific navigation pattern

## ⚡ Performance Considerations

### **Layout Optimization**
- **CSS Grid/Flexbox**: Modern layout techniques
- **Fixed Positioning**: Sidebar and header for smooth scrolling
- **Viewport Units**: Responsive sizing without JavaScript

### **Animation Strategy**
- **Smooth Transitions**: 200-300ms for navigation changes
- **Reduced Motion**: Respect user accessibility preferences
- **Hardware Acceleration**: Use transform3d for smooth animations

---

**Next**: [Corkboard View Wireframe](02-corkboard-view.md)

