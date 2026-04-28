# 🎨 Alerts Page - Visual Layout Guide

## 📱 Page Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  🔔 Alerts & Notifications              [Export Report Button]  │
│  Real-time flood alerts and emergency notifications             │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┬──────────────┬──────────────┬──────────────┐
│ 🔴 Active    │ 🟠 Monitoring│ ✅ Resolved  │ 📍 People    │
│ Alerts       │              │ Today        │ Affected     │
│    4         │      1       │      1       │   29,200     │
└──────────────┴──────────────┴──────────────┴──────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 🔍 [All (6)] [Active (4)] [Monitoring (1)] [Resolved (1)]      │
│                                          [Search alerts...]  🔍  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ ║ 🚨 Severe Flood Warning - South Delhi        [CRITICAL] 🔴   │
│ ║                                               [Active] 🔴     │
│ ║ Heavy rainfall expected in the next 2 hours...                │
│ ║ 📍 South Delhi  🕐 5 min ago  💧 95mm  🌊 4.2m               │
│ ║ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░ 15,000 people                    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ ║ ⚠️ Flash Flood Alert - North Delhi           [HIGH] 🟠       │
│ ║                                               [Active] 🔴     │
│ ║ Moderate to heavy rainfall detected...                        │
│ ║ 📍 North Delhi  🕐 15 min ago  💧 72mm  🌊 3.5m              │
│ ║ ▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░░░░░ 8,500 people                     │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ ║ ℹ️ Moderate Risk - East Delhi                [MEDIUM] 🟡     │
│ ║                                               [Active] 🔴     │
│ ║ Rainfall intensity increasing...                              │
│ ║ 📍 East Delhi  🕐 30 min ago  💧 48mm  🌊 2.8m               │
│ ║ ▓▓▓▓▓▓▓░░░░░░░░░░░░░░░░░░░ 5,200 people                     │
└─────────────────────────────────────────────────────────────────┘

... more alerts ...
```

---

## 🎯 Alert Card Anatomy

```
┌─────────────────────────────────────────────────────────────────┐
│ ║ [Color Bar]                                                    │
│ ║                                                                │
│ ║  [Icon]  [Alert Title]                    [Status Badge]      │
│ ║          [Alert Message]                  [Type Badge]        │
│ ║                                                                │
│ ║  📍 Location  🕐 Time  💧 Rainfall  🌊 Water Level            │
│ ║                                                                │
│ ║  Affected Population: [Progress Bar] X,XXX people             │
└─────────────────────────────────────────────────────────────────┘
```

### Color Bar (Left Edge)
- **Red** - CRITICAL alerts
- **Orange** - HIGH alerts
- **Yellow** - MEDIUM alerts
- **Blue** - LOW alerts

### Icon (Animated)
- 🚨 AlertTriangle - CRITICAL
- ⚠️ AlertCircle - HIGH
- ℹ️ Info - MEDIUM
- 🔔 Bell - LOW

### Status Badge
- 🔴 **Active** - Red with pulsing dot
- 🟠 **Monitoring** - Orange with clock icon
- ✅ **Resolved** - Green with checkmark

### Type Badge
- **CRITICAL** - Red gradient
- **HIGH** - Orange gradient
- **MEDIUM** - Yellow gradient
- **LOW** - Blue gradient

---

## 🔍 Filter Bar

```
┌─────────────────────────────────────────────────────────────────┐
│ 🔍 Filter:                                                       │
│                                                                  │
│  [All Alerts (6)]  [Active (4)]  [Monitoring (1)]  [Resolved (1)]│
│                                                                  │
│                                      [🔍 Search alerts...]       │
└─────────────────────────────────────────────────────────────────┘
```

### Active Filter
- Blue gradient background
- White text
- Shadow effect

### Inactive Filters
- Gray background
- Gray text
- Hover effect

---

## 📋 Alert Detail Modal

```
┌─────────────────────────────────────────────────────────────────┐
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ [Gradient Header - Matches Alert Type]                  [X] │ │
│ │                                                              │ │
│ │ 🚨 Severe Flood Warning - South Delhi                       │ │
│ │    December 15, 2024 14:30                                  │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                  │
│ Alert Details                                                    │
│ Heavy rainfall expected in the next 2 hours. Water level        │
│ rising rapidly. Immediate evacuation recommended...             │
│                                                                  │
│ ┌──────────────────┬──────────────────┐                        │
│ │ 📍 Location      │ 💧 Rainfall      │                        │
│ │ South Delhi      │ 95mm             │                        │
│ └──────────────────┴──────────────────┘                        │
│ ┌──────────────────┬──────────────────┐                        │
│ │ 🌊 Water Level   │ ⚠️ Affected      │                        │
│ │ 4.2m             │ 15,000           │                        │
│ └──────────────────┴──────────────────┘                        │
│                                                                  │
│ [View on Map]              [Share Alert]                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📊 Statistics Cards

```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ 🔔           │  │ 🕐           │  │ ✅           │  │ 📍           │
│ Active       │  │ Monitoring   │  │ Resolved     │  │ People       │
│ Alerts       │  │              │  │ Today        │  │ Affected     │
│              │  │              │  │              │  │              │
│    4         │  │      1       │  │      1       │  │   29,200     │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘
  Red bg           Orange bg         Green bg          Blue bg
```

---

## 🎨 Color Scheme

### Alert Types
```
CRITICAL:  ████████  Red (#ef4444 → #f43f5e)
HIGH:      ████████  Orange (#f59e0b → #f59e0b)
MEDIUM:    ████████  Yellow (#eab308 → #f59e0b)
LOW:       ████████  Blue (#3b82f6 → #06b6d4)
```

### Status Colors
```
Active:     🔴 Red (#ef4444)
Monitoring: 🟠 Orange (#f59e0b)
Resolved:   ✅ Green (#10b981)
```

---

## 🎭 Animations

### On Page Load
1. Header fades in from top
2. Stats cards appear with stagger effect
3. Filter bar slides in
4. Alert cards cascade from left

### On Hover
- Card lifts up (scale 1.01)
- Icon rotates 360°
- Shadow intensifies
- Title changes color to blue

### On Click
- Modal fades in with backdrop blur
- Modal scales from 0.9 to 1.0
- Smooth transition

### Status Indicators
- Active dot pulses continuously
- Progress bars animate on load
- Filter buttons scale on click

---

## 📱 Responsive Breakpoints

### Desktop (1024px+)
- 4 stat cards in a row
- Full filter bar with search
- Complete alert cards
- Modal at max-width 2xl

### Tablet (768px - 1023px)
- 2 stat cards per row
- Stacked filters and search
- Adjusted alert cards
- Modal at max-width xl

### Mobile (< 768px)
- 1 stat card per row
- Vertical filter buttons
- Simplified alert cards
- Full-width modal

---

## 🔔 Interactive Elements

### Clickable
- ✅ Alert cards → Open modal
- ✅ Filter buttons → Filter alerts
- ✅ Search input → Filter by text
- ✅ Export button → Download report
- ✅ Modal buttons → Actions
- ✅ Close button → Close modal

### Hover Effects
- ✅ Cards lift and scale
- ✅ Icons rotate
- ✅ Buttons change color
- ✅ Shadows intensify

---

## 📝 Sample Alert Data

```javascript
{
  id: 1,
  type: 'CRITICAL',
  title: 'Severe Flood Warning - South Delhi',
  message: 'Heavy rainfall expected...',
  location: 'South Delhi',
  timestamp: '5 min ago',
  status: 'active',
  rainfall: 95,
  waterLevel: 4.2,
  affectedPopulation: 15000
}
```

---

## ✨ Key Features Visualization

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                  │
│  🔍 SEARCH          📊 STATS          🎯 FILTER                 │
│  Find alerts       Track metrics     Sort by status             │
│                                                                  │
│  📋 DETAILS         🎨 VISUAL         ⚡ REAL-TIME              │
│  Full info         Color-coded       Live updates               │
│                                                                  │
│  📱 RESPONSIVE      🎭 ANIMATED       💾 EXPORT                 │
│  All devices       Smooth UX         Download data              │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

**This visual guide helps understand the layout and structure of the Alerts page!**
