# 📌 Corkboard View Wireframe

> **Scene management interface with visual story organization**

## 🎯 Overview

The Corkboard view provides a visual overview of all story scenes, inspired by traditional writer's corkboards with index cards. This is the primary workspace for organizing and managing story structure.

## 📐 Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                         TOP BAR                                 │
│  "Story Title" [Edit]     │     [+ New Scene] [View Options]    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│                    CORKBOARD GRID                               │
│                                                                 │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐            │
│  │ SCENE 1 │  │ SCENE 2 │  │ SCENE 3 │  │ SCENE 4 │            │
│  │ ─────── │  │ ─────── │  │ ─────── │  │ ─────── │            │
│  │ Title   │  │ Title   │  │ Title   │  │ Title   │            │
│  │         │  │         │  │         │  │         │            │
│  │ Content │  │ Content │  │ Content │  │ Content │            │
│  │ Preview │  │ Preview │  │ Preview │  │ Preview │            │
│  │         │  │         │  │         │  │         │            │
│  │ [Edit]  │  │ [Edit]  │  │ [Edit]  │  │ [Edit]  │            │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘            │
│                                                                 │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐            │
│  │ SCENE 5 │  │ SCENE 6 │  │ SCENE 7 │  │   NEW   │            │
│  │ ─────── │  │ ─────── │  │ ─────── │  │ ─────── │            │
│  │ Title   │  │ Title   │  │ Title   │  │   [+]   │            │
│  │         │  │         │  │         │  │         │            │
│  │ Content │  │ Content │  │ Content │  │  Add    │            │
│  │ Preview │  │ Preview │  │ Preview │  │ Scene   │            │
│  │         │  │         │  │         │  │         │            │
│  │ [Edit]  │  │ [Edit]  │  │ [Edit]  │  │         │            │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 🃏 Scene Card Design

### **Card Structure**
```
┌─────────────────────────────────┐
│ [Scene #] [Status] [Menu ⋮]     │ ← Header
├─────────────────────────────────┤
│ Scene Title                     │ ← Title (editable)
├─────────────────────────────────┤
│ Content preview text that       │
│ shows the first few lines of    │ ← Content Preview
│ the scene content to give       │
│ context...                      │
├─────────────────────────────────┤
│ Characters: Alice, Bob          │ ← Metadata
│ Word Count: 245                 │
├─────────────────────────────────┤
│ [Edit] [Move] [Delete]          │ ← Actions
└─────────────────────────────────┘
```

### **Card States**
- **Normal**: Standard glass-morphism styling
- **Selected**: Highlighted border and glow effect
- **Editing**: Inline editing mode for title
- **Dragging**: Elevated shadow and reduced opacity
- **Empty**: Dashed border placeholder for new scenes

## 🎛️ Top Bar Controls

### **Left Side - Project Info**
```
┌─────────────────────────────────┐
│ 📖 "The Great Adventure"        │ ← Project name (clickable to edit)
│    Last saved: 2 minutes ago    │ ← Save status
└─────────────────────────────────┘
```

### **Right Side - Actions**
```
┌─────────────────────────────────┐
│ [+ New Scene] [Grid] [List] [⚙] │
└─────────────────────────────────┘
```

**Action Buttons:**
- **+ New Scene**: Creates new scene card
- **Grid/List Toggle**: Switch between card grid and list view
- **View Options**: Sorting, filtering, display preferences

## 📊 Grid Layout Options

### **Desktop Grid (1200px+)**
- **4 columns** on large screens
- **Card size**: 280px × 320px
- **Gap**: 24px between cards
- **Responsive**: Adjusts to container width

### **Tablet Grid (768px - 1199px)**
- **3 columns** on medium screens
- **Card size**: 260px × 300px
- **Gap**: 20px between cards

### **Mobile List (320px - 767px)**
- **Single column** list view
- **Card size**: Full width × 120px (compact)
- **Gap**: 16px between cards

## 🎨 Visual Design Elements

### **Glass-Morphism Cards**
```css
/* Card styling concept */
.scene-card {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
}
```

### **Color Coding System**
- **Draft Scenes**: Default glass styling
- **Complete Scenes**: Subtle green accent
- **Needs Review**: Subtle orange accent
- **Important Scenes**: Purple accent (brand color)

## 🔄 Interactions & Behaviors

### **Card Interactions**
1. **Click to Edit**: Single click opens scene editor
2. **Drag to Reorder**: Drag and drop to reorganize scenes
3. **Right-click Menu**: Context menu with additional options
4. **Hover Effects**: Subtle glow and elevation

### **Keyboard Navigation**
- **Arrow Keys**: Navigate between cards
- **Enter**: Edit selected card
- **Delete**: Delete selected card (with confirmation)
- **Ctrl+N**: Create new scene

### **Touch Gestures (Mobile/Tablet)**
- **Tap**: Select/edit scene
- **Long Press**: Show context menu
- **Swipe**: Navigate between scenes in list view

## 📝 Content Management

### **Scene Creation Flow**
1. Click **"+ New Scene"** or **"Add Scene"** card
2. **Inline title editing** appears
3. **Auto-focus** on title field
4. **Enter** to confirm, **Escape** to cancel
5. **Automatic positioning** at end of grid

### **Scene Editing**
1. **Click scene card** to open editor
2. **Modal or slide-out panel** with full editor
3. **Auto-save** as user types
4. **Return to corkboard** with updated preview

### **Scene Organization**
- **Drag and drop** reordering
- **Bulk selection** with checkboxes
- **Move to different acts/chapters** (future feature)

## 🔍 Search & Filter

### **Quick Search**
```
┌─────────────────────────────────┐
│ 🔍 Search scenes...             │ ← Search input in top bar
└─────────────────────────────────┘
```

### **Filter Options**
- **By Status**: Draft, Complete, Needs Review
- **By Character**: Scenes containing specific characters
- **By Word Count**: Range filters
- **By Date**: Recently modified, creation date

## 📱 Responsive Adaptations

### **Desktop Experience**
- **Full grid layout** with hover interactions
- **Keyboard shortcuts** prominently displayed
- **Multi-selection** with Ctrl/Cmd+click

### **Tablet Experience**
- **Touch-optimized** card sizes
- **Gesture navigation** between scenes
- **Simplified toolbar** with essential actions

### **Mobile Experience**
- **List view** for better readability
- **Swipe actions** for quick operations
- **Bottom sheet** for scene editing

## 🎯 Success Metrics

### **Usability Goals**
- **Quick scene overview**: Users can scan all scenes in under 5 seconds
- **Efficient reordering**: Drag-and-drop works smoothly on all devices
- **Fast scene creation**: New scene creation in under 3 clicks

### **Visual Goals**
- **Creative inspiration**: Interface feels like a writer's workspace
- **Clear hierarchy**: Important information is immediately visible
- **Consistent branding**: Maintains MythosLab's mystical aesthetic

---

**Next**: [Timeline View Wireframe](03-timeline-view.md)

