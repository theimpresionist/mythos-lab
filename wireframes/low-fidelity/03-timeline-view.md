# ⏱️ Timeline View Wireframe

> **Chronological story organization and event management**

## 🎯 Overview

The Timeline view provides a chronological visualization of story events, helping writers maintain narrative consistency and track the progression of their story across time. This view is essential for complex narratives with multiple plot threads.

## 📐 Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                         TOP BAR                                 │
│  Timeline: "Story Title"  │  [+ Add Event] [View] [Filter]      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│                    TIMELINE VISUALIZATION                       │
│                                                                 │
│ Time Scale: [Day] [Week] [Month] [Year] [Custom]               │
│                                                                 │
│ ┌─ DAY 1 ──────────────────────────────────────────────────┐   │
│ │                                                          │   │
│ │  ●─────● Event 1: "Hero's Call"                         │   │
│ │  │     └─ Scene 1, 2                                    │   │
│ │  │                                                      │   │
│ │  ●─────● Event 2: "Meeting the Mentor"                  │   │
│ │        └─ Scene 3                                       │   │
│ └──────────────────────────────────────────────────────────┘   │
│                                                                 │
│ ┌─ DAY 2 ──────────────────────────────────────────────────┐   │
│ │                                                          │   │
│ │  ●─────● Event 3: "Crossing the Threshold"              │   │
│ │  │     └─ Scene 4, 5, 6                                 │   │
│ │  │                                                      │   │
│ │  ●─────● Event 4: "First Challenge"                     │   │
│ │        └─ Scene 7                                       │   │
│ └──────────────────────────────────────────────────────────┘   │
│                                                                 │
│ ┌─ DAY 3 ──────────────────────────────────────────────────┐   │
│ │                                                          │   │
│ │  ●─────● Event 5: "Revelation"                          │   │
│ │        └─ Scene 8, 9                                    │   │
│ └──────────────────────────────────────────────────────────┘   │
│                                                                 │
│ [+ Add Time Period]                                             │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 📅 Timeline Structure

### **Time Period Cards**
```
┌─ DAY 1 ──────────────────────────────────────────────────┐
│ [Edit Period] [Add Event] [⋮ Menu]                       │
├───────────────────────────────────────────────────────────┤
│                                                           │
│  ●─────● Event Title                                     │
│  │     ├─ Scene 1: "Opening"                             │
│  │     ├─ Scene 2: "Inciting Incident"                   │
│  │     └─ Characters: Alice, Bob                         │
│  │                                                       │
│  ●─────● Another Event                                   │
│        ├─ Scene 3: "Response"                            │
│        └─ Characters: Alice                              │
│                                                           │
│  [+ Add Event to this period]                            │
└───────────────────────────────────────────────────────────┘
```

### **Event Structure**
```
●─────● Event Title
│     ├─ Scene References
│     ├─ Character Involvement
│     ├─ Duration/Time
│     └─ Notes/Description
```

## 🎛️ Top Bar Controls

### **Left Side - Context**
```
┌─────────────────────────────────┐
│ ⏱️ Timeline: "The Great Adventure" │
│    📊 5 periods, 12 events       │
└─────────────────────────────────┘
```

### **Right Side - Actions**
```
┌─────────────────────────────────┐
│ [+ Add Event] [📅] [🔍] [⚙️]    │
└─────────────────────────────────┘
```

**Action Buttons:**
- **+ Add Event**: Create new timeline event
- **📅 View Options**: Switch timeline scales and layouts
- **🔍 Filter**: Filter by characters, scenes, or event types
- **⚙️ Settings**: Timeline preferences and customization

## 📊 Timeline Scale Options

### **Time Scale Selector**
```
┌─────────────────────────────────────────────────────────┐
│ Scale: [Hour] [Day] [Week] [Month] [Year] [Custom]     │
└─────────────────────────────────────────────────────────┘
```

### **Scale Behaviors**
- **Hour**: Detailed view for single-day stories
- **Day**: Standard view for most narratives
- **Week**: Medium-term story arcs
- **Month**: Long-form narratives and series
- **Year**: Epic sagas and generational stories
- **Custom**: User-defined time periods

## 🎨 Visual Design Elements

### **Timeline Styling**
```css
/* Timeline visual concept */
.timeline-period {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(16px);
  border-left: 4px solid var(--accent-primary);
  margin-bottom: 1.5rem;
}

.timeline-event {
  position: relative;
  padding-left: 2rem;
}

.timeline-event::before {
  content: '';
  position: absolute;
  left: 0;
  width: 12px;
  height: 12px;
  background: var(--accent-primary);
  border-radius: 50%;
}
```

### **Color Coding System**
- **Main Plot Events**: Purple (brand color)
- **Character Development**: Pink accent
- **World Building**: Blue accent
- **Conflict/Tension**: Red accent
- **Resolution**: Green accent

## 🔄 Interactions & Behaviors

### **Event Management**
1. **Click Event**: Expand to show details
2. **Double-click**: Edit event inline
3. **Drag Event**: Move between time periods
4. **Right-click**: Context menu with options

### **Time Period Management**
1. **Click Period Header**: Collapse/expand period
2. **Edit Period**: Rename or adjust time range
3. **Add Event**: Quick event creation within period
4. **Reorder Periods**: Drag and drop time periods

### **Scene Integration**
- **Scene Links**: Click scene reference to open in editor
- **Scene Assignment**: Drag scenes from corkboard to timeline
- **Scene Indicators**: Visual markers for scenes within events

## 📝 Event Creation Flow

### **Quick Add Event**
```
┌─────────────────────────────────────────────────────────┐
│ + Add Event                                             │
├─────────────────────────────────────────────────────────┤
│ Event Title: [                                    ]     │
│ Time Period: [Day 1 ▼]                                 │
│ Duration: [2 hours ▼]                                  │
│ Characters: [Select characters...]                      │
│ Scenes: [Link existing scenes...]                      │
│                                                         │
│ Description:                                            │
│ ┌─────────────────────────────────────────────────────┐ │
│ │                                                     │ │
│ │                                                     │ │
│ └─────────────────────────────────────────────────────┘ │
│                                                         │
│ [Cancel] [Save Event]                                   │
└─────────────────────────────────────────────────────────┘
```

### **Event Details Panel**
```
┌─────────────────────────────────────────────────────────┐
│ Event: "Hero's Call"                            [Edit]  │
├─────────────────────────────────────────────────────────┤
│ 📅 Day 1, Morning (2 hours)                            │
│ 👥 Characters: Alice (protagonist), Bob (mentor)       │
│ 📝 Scenes: Scene 1, Scene 2                           │
│                                                         │
│ Description:                                            │
│ The hero receives the call to adventure and initially  │
│ refuses, but circumstances force their hand...          │
│                                                         │
│ Notes:                                                  │
│ • Establish character motivation                        │
│ • Introduce main conflict                               │
│ • Set up mentor relationship                            │
│                                                         │
│ [Edit Event] [Delete] [Duplicate]                      │
└─────────────────────────────────────────────────────────┘
```

## 🔍 Search & Filter Options

### **Filter Panel**
```
┌─────────────────────────────────────────────────────────┐
│ 🔍 Filter Timeline                                      │
├─────────────────────────────────────────────────────────┤
│ Characters:                                             │
│ ☑ Alice    ☑ Bob    ☐ Charlie    ☐ Diana              │
│                                                         │
│ Event Types:                                            │
│ ☑ Plot    ☑ Character    ☐ World    ☐ Conflict        │
│                                                         │
│ Time Range:                                             │
│ From: [Day 1 ▼] To: [Day 5 ▼]                         │
│                                                         │
│ Scenes:                                                 │
│ ☑ Show linked scenes                                   │
│ ☐ Show unlinked events only                           │
│                                                         │
│ [Clear Filters] [Apply]                                │
└─────────────────────────────────────────────────────────┘
```

## 📱 Responsive Adaptations

### **Desktop Timeline**
- **Horizontal layout** with detailed event cards
- **Drag and drop** for easy reorganization
- **Hover details** for quick information

### **Tablet Timeline**
- **Vertical timeline** with touch-friendly controls
- **Swipe gestures** for navigation
- **Collapsible sections** for better space usage

### **Mobile Timeline**
- **Simple list view** with essential information
- **Tap to expand** event details
- **Bottom sheet** for event editing

## 🎯 Advanced Features

### **Timeline Templates**
- **Three-Act Structure**: Pre-defined periods for classic storytelling
- **Hero's Journey**: Joseph Campbell's monomyth structure
- **Five-Act Structure**: Shakespearean dramatic structure
- **Custom Templates**: User-defined timeline structures

### **Conflict Tracking**
```
┌─────────────────────────────────────────────────────────┐
│ Conflict Threads                                        │
├─────────────────────────────────────────────────────────┤
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Main Conflict: Hero vs. Dark Lord                      │
│                                                         │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Subplot: Romance Arc                                    │
│                                                         │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Character Arc: Hero's Growth                            │
└─────────────────────────────────────────────────────────┘
```

### **Export Options**
- **Timeline PDF**: Printable timeline for reference
- **Gantt Chart**: Project management style view
- **Story Bible**: Comprehensive timeline documentation

## 🎯 Success Metrics

### **Usability Goals**
- **Quick event creation**: New events in under 30 seconds
- **Easy reorganization**: Drag-and-drop works smoothly
- **Clear chronology**: Users can understand story flow at a glance

### **Narrative Goals**
- **Consistency checking**: Identify timeline conflicts
- **Pacing visualization**: See story rhythm and flow
- **Character tracking**: Monitor character involvement over time

---

**Next**: [Characters View Wireframe](04-characters-view.md)

