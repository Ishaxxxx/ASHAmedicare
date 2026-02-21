# SurakshLink API Integration Architecture

## System Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    SurakshLink Component Mount                   │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │  useState Hooks Init  │
                 │  - loading: true      │
                 │  - error: null        │
                 │  - schemes: []        │
                 │  - allSchemes: []     │
                 └──────────┬────────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   useEffect([])      │
                 │   Call fetchSchemes()│
                 └──────────┬────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────────────────┐
│                      fetchSchemes() Function                        │
│                                                                     │
│  1. setLoading(true)                                               │
│  2. setError(null)                                                 │
│  3. Try: fetch(apiUrl)                                             │
│     ├─ Check response.ok                                           │
│     ├─ Parse JSON                                                  │
│     ├─ Validate is Array                                           │
│     └─ Map data with mapSchemeData()                               │
│  4. Catch: handle errors                                           │
│  5. Finally: setLoading(false)                                     │
└─────────────────┬──────────────────────┬───────────────────────────┘
                  │                      │
           SUCCESS│                      │ERROR
                  │                      │
                  ▼                      ▼
    ┌──────────────────────┐  ┌──────────────────────┐
    │  Success Flow        │  │  Error Flow          │
    │                      │  │                      │
    │ • Map API data       │  │ • Log error          │
    │ • setAllSchemes()    │  │ • setError(message)  │
    │ • setSchemes()       │  │ • Use fallbackSchemes│
    │ • Success toast      │  │ • Warning toast      │
    └──────────┬───────────┘  └──────────┬───────────┘
               │                         │
               └─────────┬───────────────┘
                         │
                         ▼
              ┌────────────────────┐
              │  Conditional Render │
              └──────────┬──────────┘
                         │
         ┌───────────────┼───────────────┐
         │               │               │
         ▼               ▼               ▼
    ┌────────┐   ┌──────────┐   ┌──────────┐
    │Loading │   │  Error   │   │ Success  │
    │Spinner │   │  UI with │   │ Schemes  │
    │   🔄   │   │  Retry   │   │  Grid    │
    └────────┘   └──────────┘   └──────────┘
```

## Data Transformation Pipeline

```
API Response (Various Formats)
         │
         ▼
┌─────────────────────────────────────┐
│     mapSchemeData() Function        │
│                                     │
│  Input: API scheme object           │
│  Output: Standardized object        │
│                                     │
│  Handles:                           │
│  • id / scheme_id                   │
│  • name / scheme_name               │
│  • nameHindi / name_hindi           │
│  • category / scheme_category       │
│  • description / scheme_description │
│  • eligibility / eligibility_criteria│
│  • applyLink / application_url      │
│                                     │
│  Adds:                              │
│  • icon (via getIconForCategory)    │
│  • color (via getColorForCategory)  │
└──────────────┬──────────────────────┘
               │
               ▼
    Standardized Scheme Object
    {
      id: number,
      name: string,
      nameHindi: string,
      category: string,
      description: string,
      descriptionHindi: string,
      eligibility: string,
      eligibilityHindi: string,
      applyLink: string,
      icon: IconComponent,
      color: string
    }
               │
               ▼
      setAllSchemes(mapped)
      setSchemes(mapped)
```

## State Management Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     Component State                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  allSchemes: []        ← All fetched schemes (unfiltered)    │
│       │                                                      │
│       ├──► Used by: filterSchemes()                         │
│       └──► Updated by: fetchSchemes()                       │
│                                                              │
│  schemes: []           ← Filtered schemes (display)          │
│       │                                                      │
│       ├──► Used by: Render (map to cards)                   │
│       └──► Updated by: filterSchemes()                      │
│                                                              │
│  searchQuery: ""       ← User search input                   │
│       │                                                      │
│       └──► Triggers: filterSchemes()                        │
│                                                              │
│  selectedCategory: "all" ← Active filter                     │
│       │                                                      │
│       └──► Triggers: filterSchemes()                        │
│                                                              │
│  loading: true/false   ← Fetch in progress                   │
│       │                                                      │
│       └──► Controls: Loading UI display                     │
│                                                              │
│  error: null/string    ← Error message                       │
│       │                                                      │
│       └──► Controls: Error UI display                       │
│                                                              │
└─────────────────────────────────────────────────────────────┘

User Interaction Flow:
┌──────────┐     ┌──────────┐     ┌──────────────┐
│ Search   │────▶│ setState │────▶│filterSchemes │
│ Input    │     │          │     │     ()       │
└──────────┘     └──────────┘     └──────┬───────┘
                                         │
┌──────────┐     ┌──────────┐           │
│ Category │────▶│ setState │───────────┤
│ Button   │     │          │           │
└──────────┘     └──────────┘           ▼
                                  ┌─────────────┐
                                  │ setSchemes  │
                                  │ (filtered)  │
                                  └──────┬──────┘
                                         │
                                         ▼
                                  ┌─────────────┐
                                  │  Re-render  │
                                  │  with new   │
                                  │  schemes    │
                                  └─────────────┘
```

## Error Handling Strategy

```
                    fetchSchemes()
                         │
                         │
              ┌──────────┴──────────┐
              │                     │
         TRY Block            CATCH Block
              │                     │
              ▼                     ▼
      ┌───────────────┐    ┌────────────────┐
      │ API Call      │    │ Error Caught   │
      │               │    │                │
      │ • Check .ok   │    │ • Log error    │
      │ • Parse JSON  │    │ • Set error    │
      │ • Validate    │    │ • Use fallback │
      │ • Map data    │    │ • Show toast   │
      └───────┬───────┘    └────────┬───────┘
              │                     │
              │              FINALLY Block
              │                     │
              └──────────┬──────────┘
                         │
                         ▼
                  setLoading(false)
                         │
                         ▼
                  Component Renders
                         │
           ┌─────────────┼─────────────┐
           │             │             │
           ▼             ▼             ▼
      ┌────────┐   ┌─────────┐   ┌─────────┐
      │Success │   │ Error   │   │ Loading │
      │  UI    │   │ UI with │   │   UI    │
      │        │   │ Retry   │   │         │
      └────────┘   └────┬────┘   └─────────┘
                        │
                        │ User clicks Retry
                        │
                        ▼
                  fetchSchemes()
                  (Loop back)
```

## UI State Transitions

```
Component Mount
      │
      ▼
┌─────────────┐
│  Loading    │  loading = true, error = null, schemes = []
│  State      │  Display: Spinning 🔄 + "Loading Schemes..."
└──────┬──────┘
       │
       │ API Call Completes
       │
       ├─────────────┬─────────────┐
       │             │             │
  SUCCESS        ERROR          EMPTY
       │             │             │
       ▼             ▼             ▼
┌────────────┐ ┌────────────┐ ┌──────────┐
│  Success   │ │  Error     │ │   No     │
│  State     │ │  State     │ │ Results  │
│            │ │            │ │  State   │
│ loading=F  │ │ loading=F  │ │loading=F │
│ error=null │ │ error=msg  │ │error=null│
│ schemes=[] │ │ schemes=[] │ │schemes=[]│
│            │ │            │ │          │
│ Display:   │ │ Display:   │ │Display:  │
│ • Scheme   │ │ • ⚠️ icon  │ │• "No     │
│   cards    │ │ • Error    │ │  schemes │
│ • Search   │ │   message  │ │  found"  │
│ • Filters  │ │ • Retry    │ │• Search  │
│            │ │   button   │ │• Filters │
│            │ │ • Fallback │ │          │
│            │ │   notice   │ │          │
└────────────┘ └─────┬──────┘ └──────────┘
                     │
                     │ User clicks Retry
                     │
                     └──────────────────────┐
                                            │
                                            ▼
                                      Back to Loading
```

## Filter Logic Flow

```
User Input Changes
(searchQuery OR selectedCategory OR allSchemes)
      │
      ▼
useEffect triggers
      │
      ▼
filterSchemes()
      │
      ▼
Start with: filtered = allSchemes
      │
      ├─────────────────────────────────────────┐
      │                                         │
      ▼                                         │
┌──────────────────────┐                       │
│ Category Filter      │                       │
│                      │                       │
│ if (category !== all)│                       │
│   filter by category │                       │
└──────────┬───────────┘                       │
           │                                    │
           ▼                                    │
┌──────────────────────┐                       │
│ Search Filter        │                       │
│                      │                       │
│ if (searchQuery)     │                       │
│   filter by:         │                       │
│   • name             │                       │
│   • nameHindi        │                       │
│   • description      │                       │
│   • descriptionHindi │                       │
└──────────┬───────────┘                       │
           │                                    │
           │                                    │
           ▼                                    ▼
      setSchemes(filtered)                No filters
           │                                    │
           │                            setSchemes(allSchemes)
           │                                    │
           └────────────┬───────────────────────┘
                        │
                        ▼
                 Component Re-renders
                        │
                        ▼
              Display Filtered Schemes
```

## Category Mapping Architecture

```
┌────────────────────────────────────────────────────────┐
│              Category Constants                         │
├────────────────────────────────────────────────────────┤
│                                                         │
│  Category Name  →  Icon Component  →  Color Code       │
│                                                         │
│  'health'       →  FaHeartbeat     →  #e74c3c (red)    │
│  'maternal'     →  FaBaby          →  #9b59b6 (purple) │
│  'child'        →  FaBaby          →  #3498db (blue)   │
│  'insurance'    →  FaHandHolding.. →  #f39c12 (orange) │
│  'housing'      →  FaHome          →  #c0392b (dk red) │
│  'food'         →  FaUtensils      →  #27ae60 (green)  │
│  'education'    →  FaGraduationCap →  #8e44ad (violet) │
│  'financial'    →  FaMoneyBillWave →  #2ecc71 (lt grn) │
│  'other'        →  FaUser          →  #667eea (default)│
│                                                         │
└────────────────────────────────────────────────────────┘

Usage in mapSchemeData():

API Response          mapSchemeData()              Final Object
category: "health" ────────────────────────────▶ icon: FaHeartbeat
                    getIconForCategory("health")  color: "#e74c3c"
                    getColorForCategory("health")

Render:
{
  <div style={{ backgroundColor: scheme.color }}>
    <scheme.icon />  {/* Dynamic icon component */}
  </div>
}
```

## Fallback Mechanism

```
                    fetchSchemes() Called
                            │
                            ▼
                     API Request Sent
                            │
               ┌────────────┴────────────┐
               │                         │
          SUCCESS                     FAILURE
               │                         │
               ▼                         ▼
    ┌──────────────────┐     ┌──────────────────────┐
    │ Use API Data     │     │ Catch Error          │
    │                  │     │                      │
    │ • Map data       │     │ • console.error()    │
    │ • setAllSchemes()│     │ • setError(message)  │
    │ • Success toast  │     │ • Use fallbackSchemes│
    │                  │     │ • Warning toast      │
    └────────┬─────────┘     └──────────┬───────────┘
             │                          │
             └──────────┬───────────────┘
                        │
                        ▼
              Component Has Data to Display
                        │
        ┌───────────────┴───────────────┐
        │                               │
        ▼                               ▼
   ┌────────┐                      ┌─────────┐
   │ Fresh  │                      │ Static  │
   │ API    │                      │ Fallback│
   │ Data   │                      │ Data    │
   │ (12+)  │                      │ (12)    │
   └────────┘                      └─────────┘

Fallback Array (fallbackSchemes):
[
  { id: 1, name: "Ayushman Bharat...", ... },
  { id: 2, name: "Janani Suraksha...", ... },
  { id: 3, name: "PM Matru Vandana...", ... },
  ... (12 total schemes)
]

Benefits:
✅ App never shows "No data"
✅ Offline functionality
✅ Graceful degradation
✅ User always has useful information
```

## Performance Considerations

```
Component Lifecycle:

Mount → Fetch → Render → User Interacts → Re-render
  │       │       │            │              │
  │       │       │            ▼              │
  │       │       │      ┌────────────┐       │
  │       │       │      │Search/Filter│      │
  │       │       │      │Change State │      │
  │       │       │      └────────┬───┘       │
  │       │       │               │           │
  │       │       │               ▼           │
  │       │       │      ┌────────────────┐   │
  │       │       │      │filterSchemes() │   │
  │       │       │      │(Client-side)   │   │
  │       │       │      └────────┬───────┘   │
  │       │       │               │           │
  │       │       └───────────────┴───────────┘
  │       │                 Fast!
  │       │        (Array.filter in memory)
  │       │
  │       ▼
  │  Once on mount
  │  ~1-2 seconds
  │  (Network dependent)
  │
  ▼
useEffect([])
Empty deps = runs once

Optimization Opportunities:

1. Caching:
   API Data → localStorage → 24hr TTL
   ↓
   Skip API call if cache valid
   ↓
   Instant load

2. Debouncing:
   User types in search
   ↓
   Wait 300ms
   ↓
   Filter once (not every keystroke)

3. Pagination:
   Load 12 schemes initially
   ↓
   "Load More" button
   ↓
   Fetch next batch

4. Memoization:
   useMemo(() => filterSchemes(), [deps])
   ↓
   Cache filtered results
   ↓
   Skip re-filter if deps unchanged
```

---

**Diagrams Version:** 1.0  
**Last Updated:** October 2024  
**Coverage:** Complete API integration flow
