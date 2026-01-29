# 👥 Characters View Wireframe

> **Character development and relationship management interface**

## 🎯 Overview

The Characters view provides comprehensive character management tools, allowing writers to develop rich character profiles, track relationships, and maintain consistency across their narrative. This view supports both individual character development and ensemble cast management.

## 📐 Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                         TOP BAR                                 │
│  Characters (8)           │    [+ Add Character] [Grid] [⚙️]    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│                    CHARACTER GRID                               │
│                                                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │
│  │    ALICE    │  │     BOB     │  │   CHARLIE   │             │
│  │ ─────────── │  │ ─────────── │  │ ─────────── │             │
│  │ [Avatar]    │  │ [Avatar]    │  │ [Avatar]    │             │
│  │             │  │             │  │             │             │
│  │ Protagonist │  │ Mentor      │  │ Antagonist  │             │
│  │ Age: 25     │  │ Age: 45     │  │ Age: 35     │             │
│  │             │  │             │  │             │             │
│  │ Scenes: 8   │  │ Scenes: 5   │  │ Scenes: 6   │             │
│  │ [Edit]      │  │ [Edit]      │  │ [Edit]      │             │
│  └─────────────┘  └─────────────┘  └─────────────┘             │
│                                                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │
│  │    DIANA    │  │    ELENA    │  │   [+ NEW]   │             │
│  │ ─────────── │  │ ─────────── │  │ ─────────── │             │
│  │ [Avatar]    │  │ [Avatar]    │  │     [+]     │             │
│  │             │  │             │  │             │             │
│  │ Supporting  │  │ Love Int.   │  │ Add New     │             │
│  │ Age: 30     │  │ Age: 23     │  │ Character   │             │
│  │             │  │             │  │             │             │
│  │ Scenes: 3   │  │ Scenes: 4   │  │             │             │
│  │ [Edit]      │  │ [Edit]      │  │             │             │
│  └─────────────┘  └─────────────┘  └─────────────┘             │
│                                                                 │
│                    RELATIONSHIP MAP                             │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                                                         │   │
│  │    ALICE ●─────────● BOB                               │   │
│  │           │ mentor  │                                   │   │
│  │           │         │                                   │   │
│  │           ●─────────● CHARLIE                          │   │
│  │          /│ enemies │                                   │   │
│  │         / │         │                                   │   │
│  │    DIANA  │         ●─────────● ELENA                  │   │
│  │      ●────●         │ rivals  │                        │   │
│  │    friends          │         │                        │   │
│  │                     ●─────────●                        │   │
│  │                                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 🃏 Character Card Design

### **Character Card Structure**
```
┌─────────────────────────────────┐
│ [Role Badge] [Status] [Menu ⋮]  │ ← Header
├─────────────────────────────────┤
│                                 │
│        [Character Avatar]       │ ← Avatar/Image
│                                 │
├─────────────────────────────────┤
│ CHARACTER NAME                  │ ← Name (editable)
├─────────────────────────────────┤
│ Role: Protagonist               │
│ Age: 25 | Gender: Female        │ ← Basic Info
│ Occupation: Knight              │
├─────────────────────────────────┤
│ Appears in: 8 scenes            │ ← Story Integration
│ First: Scene 1 | Last: Scene 12 │
├─────────────────────────────────┤
│ [Edit Profile] [View Scenes]    │ ← Actions
└─────────────────────────────────┘
```

### **Character Card States**
- **Normal**: Standard glass-morphism styling
- **Selected**: Highlighted for relationship mapping
- **Active**: Currently being edited
- **Inactive**: Characters not in current story
- **Template**: Reusable character archetypes

## 🎛️ Top Bar Controls

### **Left Side - Character Count**
```
┌─────────────────────────────────┐
│ 👥 Characters (8)               │ ← Total character count
│    📊 5 active, 3 supporting    │ ← Character breakdown
└─────────────────────────────────┘
```

### **Right Side - Actions**
```
┌─────────────────────────────────┐
│ [+ Add Character] [Grid] [List] [⚙️] │
└─────────────────────────────────┘
```

**Action Buttons:**
- **+ Add Character**: Create new character profile
- **Grid/List Toggle**: Switch between card grid and detailed list
- **Settings**: Character view preferences and templates

## 📝 Character Profile Editor

### **Detailed Character Form**
```
┌─────────────────────────────────────────────────────────────────┐
│ Character Profile: "Alice"                              [Save]  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─ BASIC INFO ──────────────────┐ ┌─ APPEARANCE ──────────────┐ │
│ │ Name: [Alice                ] │ │ Age: [25        ]         │ │
│ │ Role: [Protagonist      ▼   ] │ │ Height: [5'6"     ]       │ │
│ │ Occupation: [Knight         ] │ │ Hair: [Brown      ]       │ │
│ │ Status: [Active         ▼   ] │ │ Eyes: [Green      ]       │ │
│ └───────────────────────────────┘ │ Build: [Athletic  ]       │ │
│                                   └───────────────────────────┘ │
│                                                                 │
│ ┌─ PERSONALITY ─────────────────────────────────────────────────┐ │
│ │ Traits: [Brave, Determined, Stubborn                       ] │ │
│ │                                                             │ │
│ │ Motivation:                                                 │ │
│ │ ┌─────────────────────────────────────────────────────────┐ │ │
│ │ │ To save her kingdom from the dark lord and prove       │ │ │
│ │ │ herself worthy of her father's legacy...               │ │ │
│ │ └─────────────────────────────────────────────────────────┘ │ │
│ │                                                             │ │
│ │ Backstory:                                                  │ │
│ │ ┌─────────────────────────────────────────────────────────┐ │ │
│ │ │ Born into nobility but trained as a warrior...         │ │ │
│ │ │                                                         │ │ │
│ │ └─────────────────────────────────────────────────────────┘ │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─ STORY INTEGRATION ───────────────────────────────────────────┐ │
│ │ First Appearance: [Scene 1 ▼]                              │ │
│ │ Character Arc: [Hero's Journey ▼]                          │ │
│ │                                                             │ │
│ │ Scenes: [1] [2] [3] [5] [7] [8] [10] [12]                 │ │
│ │                                                             │ │
│ │ Relationships:                                              │ │
│ │ • Bob (Mentor) - Teaches combat and wisdom                 │ │
│ │ • Charlie (Enemy) - Primary antagonist                     │ │
│ │ • Diana (Friend) - Loyal companion                         │ │
│ │ [+ Add Relationship]                                        │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ [Cancel] [Save Character]                                       │
└─────────────────────────────────────────────────────────────────┘
```

## 🕸️ Relationship Mapping

### **Interactive Relationship Map**
```
┌─────────────────────────────────────────────────────────────────┐
│ Relationship Map                                    [Edit Mode] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│     ALICE ●─────────● BOB                                      │
│            │ mentor  │                                          │
│            │ trust   │                                          │
│            ●─────────● CHARLIE                                 │
│           /│ enemies │                                          │
│          / │ hatred  │                                          │
│     DIANA  │         ●─────────● ELENA                         │
│       ●────●         │ rivals  │                               │
│     friends          │ tension │                               │
│     loyalty          ●─────────●                               │
│                                                                 │
│ Relationship Types:                                             │
│ ━━━ Family    ━━━ Romance    ━━━ Friendship                    │
│ ━━━ Rivalry   ━━━ Mentorship ━━━ Conflict                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### **Relationship Editor**
```
┌─────────────────────────────────────────────────────────────────┐
│ Edit Relationship: Alice ↔ Bob                                 │
├─────────────────────────────────────────────────────────────────┤
│ Relationship Type: [Mentorship ▼]                              │
│ Strength: [●●●●○] Strong                                       │
│ Status: [Active ▼]                                             │
│                                                                 │
│ Description:                                                    │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Bob serves as Alice's mentor, teaching her combat skills    │ │
│ │ and providing wisdom about leadership. Their relationship   │ │
│ │ evolves from teacher-student to mutual respect...          │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ Key Scenes:                                                     │
│ • Scene 2: First meeting and training begins                   │
│ • Scene 5: Bob shares his past and motivations                 │
│ • Scene 8: Alice surpasses Bob's expectations                  │
│                                                                 │
│ [Delete Relationship] [Save Changes]                           │
└─────────────────────────────────────────────────────────────────┘
```

## 🎨 Visual Design Elements

### **Character Role Badges**
- **Protagonist**: Purple badge with crown icon
- **Antagonist**: Red badge with sword icon
- **Supporting**: Blue badge with star icon
- **Love Interest**: Pink badge with heart icon
- **Mentor**: Gold badge with book icon
- **Comic Relief**: Green badge with smile icon

### **Character Status Indicators**
- **Active**: Green dot - appears in current story
- **Inactive**: Gray dot - not in current story
- **Developing**: Orange dot - character in development
- **Template**: Blue dot - reusable character template

## 🔄 Interactions & Behaviors

### **Character Management**
1. **Click Character**: Open detailed profile editor
2. **Drag Character**: Reorder in grid or add to scenes
3. **Right-click**: Context menu with quick actions
4. **Double-click Name**: Inline name editing

### **Relationship Management**
1. **Click Relationship Line**: Edit relationship details
2. **Drag Between Characters**: Create new relationship
3. **Hover Relationship**: Show quick details tooltip
4. **Delete Relationship**: Right-click and delete

### **Scene Integration**
- **Scene Assignment**: Drag characters to timeline events
- **Scene Filtering**: Show only characters in selected scenes
- **Character Tracking**: Visual indicators for character presence

## 📊 Character Analytics

### **Character Statistics Panel**
```
┌─────────────────────────────────────────────────────────────────┐
│ Character Analytics                                             │
├─────────────────────────────────────────────────────────────────┤
│ Most Active: Alice (8 scenes, 2,450 words)                     │
│ Least Active: Elena (2 scenes, 340 words)                      │
│                                                                 │
│ Character Distribution:                                         │
│ ████████████████████████████████████████ Alice (40%)          │
│ ████████████████████████ Bob (25%)                            │
│ ████████████████ Charlie (20%)                                │
│ ████████ Diana (10%)                                          │
│ ████ Elena (5%)                                               │
│                                                                 │
│ Relationship Density: 8 connections (Dense)                    │
│ Character Arcs: 3 complete, 2 in progress                      │
└─────────────────────────────────────────────────────────────────┘
```

## 📱 Responsive Adaptations

### **Desktop Characters**
- **Grid layout** with detailed character cards
- **Interactive relationship map** with drag-and-drop
- **Multi-panel editing** for complex character development

### **Tablet Characters**
- **Responsive grid** with touch-optimized cards
- **Simplified relationship view** with tap interactions
- **Slide-out panels** for character editing

### **Mobile Characters**
- **List view** with essential character information
- **Swipe actions** for quick character operations
- **Bottom sheet** for character editing and relationships

## 🎯 Advanced Features

### **Character Templates**
```
┌─────────────────────────────────────────────────────────────────┐
│ Character Templates                                             │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐               │
│ │   HERO      │ │   MENTOR    │ │ ANTAGONIST  │               │
│ │ ─────────── │ │ ─────────── │ │ ─────────── │               │
│ │ Young adult │ │ Wise elder  │ │ Fallen hero │               │
│ │ Reluctant   │ │ Experienced │ │ Corrupted   │               │
│ │ Determined  │ │ Patient     │ │ Ambitious   │               │
│ │ [Use]       │ │ [Use]       │ │ [Use]       │               │
│ └─────────────┘ └─────────────┘ └─────────────┘               │
│                                                                 │
│ [Create Custom Template] [Import Templates]                    │
└─────────────────────────────────────────────────────────────────┘
```

### **Character Arc Tracking**
- **Hero's Journey**: Track character through monomyth stages
- **Character Growth**: Measure character development over time
- **Relationship Evolution**: Track how relationships change
- **Conflict Resolution**: Monitor character conflict arcs

### **Export Options**
- **Character Bible**: Comprehensive character documentation
- **Relationship Chart**: Visual relationship mapping
- **Character Sheets**: RPG-style character summaries

## 🎯 Success Metrics

### **Usability Goals**
- **Quick character creation**: New characters in under 2 minutes
- **Easy relationship mapping**: Visual relationship creation
- **Efficient character tracking**: Clear character presence in story

### **Creative Goals**
- **Rich character development**: Detailed character profiles
- **Consistent characterization**: Character trait tracking
- **Dynamic relationships**: Evolving character connections

---

**Next**: [Settings & About Wireframes](05-settings-about.md)

