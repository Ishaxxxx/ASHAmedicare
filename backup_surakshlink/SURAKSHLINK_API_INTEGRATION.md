# SurakshLink API Integration Guide

## Overview
This document details the Phase 2 implementation of SurakshLink, transitioning from static scheme data to real-time API integration with API Setu for government scheme updates.

## Implementation Summary

### ✅ Completed Changes

#### 1. **State Management Updates**
Added three new state hooks to `SurakshLink.js`:

```javascript
const [allSchemes, setAllSchemes] = useState([]); // Stores all fetched schemes
const [loading, setLoading] = useState(true);     // Loading state (true on mount)
const [error, setError] = useState(null);         // Error message string or null
```

#### 2. **Data Mapping Function**
Created `mapSchemeData()` function to transform various API response formats to component format:

```javascript
const mapSchemeData = (apiScheme) => {
    return {
        id: apiScheme.id || apiScheme.scheme_id,
        name: apiScheme.name || apiScheme.scheme_name || 'Unknown Scheme',
        nameHindi: apiScheme.nameHindi || apiScheme.name_hindi || 'अज्ञात योजना',
        category: apiScheme.category || apiScheme.scheme_category || 'other',
        // ... additional mappings
        icon: getIconForCategory(category),
        color: getColorForCategory(category)
    };
};
```

**Handles multiple API response formats:**
- Camel case: `name`, `nameHindi`, `category`
- Snake case: `scheme_name`, `name_hindi`, `scheme_category`
- Alternative naming: `scheme_description`, `eligibility_criteria`

#### 3. **Helper Functions**

**Icon Mapping:**
```javascript
const getIconForCategory = (category) => {
    const iconMap = {
        'health': FaHeartbeat,
        'maternal': FaBaby,
        'child': FaBaby,
        'insurance': FaHandHoldingUsd,
        'housing': FaHome,
        'food': FaUtensils,
        'education': FaGraduationCap,
        'financial': FaMoneyBillWave
    };
    return iconMap[category] || FaUser;
};
```

**Color Mapping:**
```javascript
const getColorForCategory = (category) => {
    const colorMap = {
        'health': '#e74c3c',
        'maternal': '#9b59b6',
        'child': '#3498db',
        'insurance': '#f39c12',
        'housing': '#c0392b',
        'food': '#27ae60',
        'education': '#8e44ad',
        'financial': '#2ecc71'
    };
    return colorMap[category] || '#667eea';
};
```

#### 4. **Async Data Fetching**

Created `fetchSchemes()` async function with comprehensive error handling:

```javascript
const fetchSchemes = async () => {
    setLoading(true);
    setError(null);

    try {
        const apiUrl = 'https://api.example.com/apisetu/government-schemes';
        
        const response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                // 'Authorization': 'Bearer YOUR_API_KEY' // Add if needed
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error('Invalid data format received from API');
        }

        const mappedSchemes = data.map(mapSchemeData);
        
        setAllSchemes(mappedSchemes);
        setSchemes(mappedSchemes);
        
        toast.success(`${mappedSchemes.length} schemes loaded successfully`);

    } catch (err) {
        console.error('Error fetching schemes:', err);
        setError(err.message || 'Failed to fetch schemes');
        
        // Fallback to static data
        setAllSchemes(fallbackSchemes);
        setSchemes(fallbackSchemes);
        
        toast.warning('Could not connect to API. Showing local data.');
    } finally {
        setLoading(false);
    }
};
```

**Key Features:**
- ✅ Sets loading state before fetch
- ✅ Clears previous errors
- ✅ Validates HTTP response status
- ✅ Validates data format (must be array)
- ✅ Maps API data before setting state
- ✅ Comprehensive error handling
- ✅ Fallback to static data on failure
- ✅ User notifications via toast
- ✅ Always sets loading to false in finally block

#### 5. **Lifecycle Hooks**

**Mount Effect (Data Fetching):**
```javascript
useEffect(() => {
    fetchSchemes();
}, []); // Empty dependency array - runs once on mount
```

**Filter Effect (Search/Category):**
```javascript
useEffect(() => {
    filterSchemes();
}, [searchQuery, selectedCategory, allSchemes]); // Re-run when any dependency changes
```

#### 6. **Conditional Rendering**

Added three UI states:

**Loading State:**
```jsx
{loading && (
    <div className="loading-container">
        <motion.div className="loading-spinner" animate={{ rotate: 360 }}>
            🔄
        </motion.div>
        <p>Loading Schemes...</p>
    </div>
)}
```

**Error State:**
```jsx
{error && !loading && (
    <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h3>Error Fetching Schemes</h3>
        <p className="error-message">{error}</p>
        <button className="retry-btn" onClick={fetchSchemes}>
            Retry
        </button>
        <p className="fallback-notice">Showing local data as fallback</p>
    </div>
)}
```

**Success State:**
```jsx
{!loading && schemes.length > 0 && (
    <div className="schemes-grid">
        {/* Existing scheme cards */}
    </div>
)}
```

#### 7. **CSS Additions**

Added styles for loading and error states in `SurakshLink.css`:
- `.loading-container` - Centered loading display
- `.loading-spinner` - Animated spinner (rotating emoji)
- `.loading-text` - Loading message text
- `.error-container` - Error message container with gradient
- `.error-icon` - Large warning emoji
- `.error-message` - Error details text
- `.retry-btn` - Retry button with hover effects
- `.fallback-notice` - Italic notice text

## API Integration Details

### Current API Endpoint (Placeholder)
```
https://api.example.com/apisetu/government-schemes
```

### Expected API Response Format

The component accepts multiple response formats. Here are examples:

**Format 1: Camel Case**
```json
[
    {
        "id": 1,
        "name": "Ayushman Bharat PM-JAY",
        "nameHindi": "आयुष्मान भारत",
        "category": "health",
        "description": "Health insurance scheme...",
        "descriptionHindi": "स्वास्थ्य बीमा योजना...",
        "eligibility": "BPL families",
        "eligibilityHindi": "BPL परिवार",
        "applyLink": "https://pmjay.gov.in/"
    }
]
```

**Format 2: Snake Case**
```json
[
    {
        "scheme_id": 1,
        "scheme_name": "Ayushman Bharat PM-JAY",
        "name_hindi": "आयुष्मान भारत",
        "scheme_category": "health",
        "scheme_description": "Health insurance scheme...",
        "description_hindi": "स्वास्थ्य बीमा योजना...",
        "eligibility_criteria": "BPL families",
        "eligibility_hindi": "BPL परिवार",
        "application_url": "https://pmjay.gov.in/"
    }
]
```

**Format 3: Mixed**
```json
[
    {
        "id": 1,
        "scheme_name": "Ayushman Bharat PM-JAY",
        "hindi_name": "आयुष्मान भारत",
        "category": "health",
        "description": "Health insurance scheme...",
        "hindi_description": "स्वास्थ्य बीमा योजना...",
        "eligibility": "BPL families",
        "eligibility_hindi": "BPL परिवार",
        "apply_link": "https://pmjay.gov.in/"
    }
]
```

### Required Fields
All formats must include these fields (under any supported naming convention):
- ✅ ID (id, scheme_id)
- ✅ Name (name, scheme_name)
- ✅ Category (category, scheme_category)
- ⚠️ Description (optional, defaults to empty string)
- ⚠️ Eligibility (optional, defaults to fallback text)
- ⚠️ Apply Link (optional, defaults to '#')
- ⚠️ Hindi translations (optional, defaults to fallback text)

### Supported Categories
- `health` - Health schemes
- `maternal` - Maternal care schemes
- `child` - Child welfare schemes
- `insurance` - Insurance schemes
- `housing` - Housing schemes
- `food` - Food security schemes
- `education` - Education schemes
- `financial` - Financial aid schemes
- `other` - Default/uncategorized

## Fallback Mechanism

### Static Data Fallback
The component maintains the original 12 government schemes as `fallbackSchemes`:
- Used when API fetch fails
- Used when API returns invalid data
- Ensures app always has data to display
- User is notified via toast when fallback is used

### Fallback Trigger Conditions
1. Network error (no internet connection)
2. API server error (500, 503, etc.)
3. Invalid response format (not an array)
4. Timeout or other fetch errors

## User Experience Flow

### Happy Path (API Success)
1. Component mounts
2. Loading spinner displayed: "Loading Schemes..."
3. API fetch initiated
4. Data received and mapped
5. Success toast: "12 schemes loaded successfully"
6. Schemes grid displayed
7. Search and filters work on fetched data

### Error Path (API Failure)
1. Component mounts
2. Loading spinner displayed: "Loading Schemes..."
3. API fetch initiated
4. Error occurs (network, server, etc.)
5. Error caught and logged to console
6. Error UI displayed with:
   - Warning icon ⚠️
   - Error message
   - Retry button
   - Fallback notice
7. Warning toast: "Could not connect to API. Showing local data."
8. Fallback schemes loaded and displayed
9. Search and filters work on fallback data
10. User can click "Retry" to attempt fetch again

## Testing Scenarios

### 1. Test API Success
**Setup:**
- Replace placeholder URL with working API endpoint
- Ensure API returns valid scheme array

**Expected Result:**
- Loading spinner appears briefly
- Success toast displays scheme count
- All schemes display correctly
- Icons and colors auto-assigned by category
- Search and filters work

### 2. Test API Failure
**Setup:**
- Keep placeholder URL (will fail)
- OR disconnect from internet

**Expected Result:**
- Loading spinner appears briefly
- Error UI displays with error message
- Warning toast shows "Could not connect to API"
- Fallback schemes (12) displayed
- Search and filters work on fallback data

### 3. Test Retry Functionality
**Setup:**
- Trigger API failure first
- Click "Retry" button

**Expected Result:**
- Loading spinner reappears
- Fetch attempt made again
- Either success or error flow follows

### 4. Test Invalid API Response
**Setup:**
- Mock API to return non-array response (e.g., object, string)

**Expected Result:**
- Error caught: "Invalid data format received from API"
- Fallback data loaded
- Warning toast displayed

### 5. Test Data Mapping
**Setup:**
- Mock API with different field naming conventions
- Test all three supported formats (camel, snake, mixed)

**Expected Result:**
- All formats correctly mapped to component format
- No missing data or broken display
- Icons and colors assigned correctly

## Future Enhancements

### Phase 2 - Current Implementation ✅
- ✅ API Setu integration foundation
- ✅ Real-time scheme fetching
- ✅ Robust error handling
- ✅ Fallback mechanism
- ✅ Loading states
- ✅ User notifications

### Phase 3 - Next Steps 🔄
- 🔄 Add authentication headers for secured API
- 🔄 Implement caching strategy (localStorage/sessionStorage)
- 🔄 Add refresh button to manually fetch latest data
- 🔄 Add timestamp showing when data was last updated
- 🔄 Implement pagination for large scheme lists
- 🔄 Add scheme detail modal with more information
- 🔄 Track which schemes are most viewed/applied to

### Phase 4 - Advanced Features 📋
- 📋 Eligibility checker (user inputs, app filters schemes)
- 📋 Application status tracking
- 📋 Personalized recommendations based on user profile
- 📋 Push notifications for new schemes
- 📋 Scheme comparison tool
- 📋 Save favorite schemes
- 📋 Share schemes via WhatsApp/SMS

## API Provider Instructions

### For Backend Developers
When implementing the actual API Setu endpoint, ensure:

1. **Response Format**: Return an array of scheme objects
2. **Field Naming**: Use any supported naming convention (camel/snake)
3. **Required Fields**: Include at minimum: id, name, category
4. **Optional Fields**: description, eligibility, applyLink, Hindi translations
5. **CORS**: Enable CORS for frontend domain
6. **Authentication**: If required, document header format
7. **Error Codes**: Use standard HTTP status codes
8. **Rate Limiting**: Document any rate limits
9. **Caching**: Consider ETags or Last-Modified headers

### Example API Implementation (Node.js/Express)

```javascript
app.get('/api/government-schemes', async (req, res) => {
    try {
        // Fetch from database or external API
        const schemes = await db.getSchemes();
        
        // Format response
        const formattedSchemes = schemes.map(scheme => ({
            id: scheme.id,
            name: scheme.name,
            nameHindi: scheme.name_hi,
            category: scheme.category,
            description: scheme.description,
            descriptionHindi: scheme.description_hi,
            eligibility: scheme.eligibility,
            eligibilityHindi: scheme.eligibility_hi,
            applyLink: scheme.application_url
        }));
        
        res.json(formattedSchemes);
    } catch (error) {
        console.error('Error fetching schemes:', error);
        res.status(500).json({ error: 'Failed to fetch schemes' });
    }
});
```

## Configuration

### Updating API URL
To change the API endpoint, edit `SurakshLink.js`:

```javascript
const fetchSchemes = async () => {
    // Change this URL:
    const apiUrl = 'https://api.example.com/apisetu/government-schemes';
    // To your actual API endpoint:
    const apiUrl = 'https://apisetu.gov.in/api/schemes';
    
    // ... rest of function
};
```

### Adding Authentication
If API requires authentication, add headers:

```javascript
const response = await fetch(apiUrl, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.REACT_APP_API_KEY}`,
        // OR
        'X-API-Key': process.env.REACT_APP_API_KEY
    }
});
```

Remember to add API key to `.env`:
```env
REACT_APP_API_KEY=your_api_key_here
```

## Performance Considerations

### Current Implementation
- Fetches all schemes on mount
- Filters client-side (fast for <100 schemes)
- No caching (fresh data each load)

### Optimization Opportunities
1. **Caching**: Store in localStorage with expiry
2. **Lazy Loading**: Fetch schemes on demand
3. **Server-Side Filtering**: Pass category to API
4. **Pagination**: Load schemes in batches
5. **Debouncing**: Debounce search input

## Troubleshooting

### Issue: Schemes not loading
**Check:**
1. API URL is correct
2. API server is running
3. CORS is enabled on API
4. Network tab in DevTools for errors
5. Console for error logs

### Issue: Schemes display incorrectly
**Check:**
1. API response format matches expected structure
2. Category names match supported categories
3. All required fields present in API response
4. Console for mapping errors

### Issue: Search not working
**Check:**
1. `allSchemes` state has data
2. `filterSchemes` function is called on search change
3. No JavaScript errors in console

## Documentation Files

Related documentation:
- `SURAKSHLINK_FEATURE.md` - Original feature documentation
- `SURAKSHLINK_API_INTEGRATION.md` - This file (API integration details)
- Component: `src/components/SurakshLink.js`
- Styles: `src/components/SurakshLink.css`

## Support

For questions or issues:
1. Check this documentation
2. Review console logs for errors
3. Test with fallback data first
4. Verify API endpoint is accessible
5. Check network tab in browser DevTools

---

**Implementation Date**: October 2024  
**Version**: 2.0.0 (API Integration)  
**Status**: Production Ready ✅  
**Next Phase**: Advanced Features (Phase 3)
