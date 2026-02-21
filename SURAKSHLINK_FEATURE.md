# SurakshLink - Government Schemes Portal# SurakshLink - Government Schemes Portal



## Overview## Overview

SurakshLink is a new feature added to the ASHA Worker application that provides easy access to government schemes and benefits. This feature helps ASHA workers quickly find and understand various government programs that can benefit the rural communities they serve.SurakshLink is a new feature added to the ASHA Worker application that provides easy access to government schemes and benefits. This feature helps ASHA workers quickly find and understand various government programs that can benefit the rural communities they serve.



## Features## Features



### 1. **Comprehensive Scheme Database**### 1. **Comprehensive Scheme Database**

- 12 government schemes covering multiple categories:- 12 government schemes covering multiple categories:

  - Health schemes (Ayushman Bharat, National Health Mission)  - Health schemes (Ayushman Bharat, National Health Mission)

  - Maternal & child welfare (Janani Suraksha Yojana, PMMVY, Mission Indradhanush, RBSK)  - Maternal & child welfare (Janani Suraksha Yojana, PMMVY, Mission Indradhanush, RBSK)

  - Insurance schemes (PMSBY, PMJJBY)  - Insurance schemes (PMSBY, PMJJBY)

  - Housing (Pradhan Mantri Awas Yojana)  - Housing (Pradhan Mantri Awas Yojana)

  - Food security (National Food Security Act)  - Food security (National Food Security Act)

  - Education (Beti Bachao Beti Padhao)  - Education (Beti Bachao Beti Padhao)

  - Financial aid (PM-KISAN)  - Financial aid (PM-KISAN)



### 2. **Smart Search & Filtering**### 2. **Smart Search & Filtering**

- **Search Bar**: Search schemes by name in English or Hindi- **Search Bar**: Search schemes by name in English or Hindi

- **Category Filters**: Filter by scheme type:- **Category Filters**: Filter by scheme type:

  - All Schemes  - All Schemes

  - Health  - Health

  - Maternal & Child  - Maternal & Child

  - Child Welfare  - Child Welfare

  - Insurance  - Insurance

  - Housing  - Housing

  - Food Security  - Food Security

  - Education  - Education

  - Financial Aid  - Financial Aid



### 3. **Bilingual Support**### 3. **Bilingual Support**

- Full English and Hindi translations- Full English and Hindi translations

- Automatic language switching based on app language preference- Automatic language switching based on app language preference

- Hindi font support for better readability- Hindi font support for better readability



### 4. **Detailed Scheme Information**### 4. **Detailed Scheme Information**

Each scheme card displays:Each scheme card displays:

- **Name**: In both English and Hindi- **Name**: In both English and Hindi

- **Description**: What the scheme provides- **Description**: What the scheme provides

- **Eligibility**: Who can apply- **Eligibility**: Who can apply

- **Apply Button**: Direct link to official government application portal- **Apply Button**: Direct link to official government application portal



### 5. **Visual Design**### 5. **Visual Design**

- Color-coded scheme cards for easy identification- Color-coded scheme cards for easy identification

- Icon-based categorization- Icon-based categorization

- Responsive design for mobile and desktop- Responsive design for mobile and desktop

- Smooth animations and hover effects- Smooth animations and hover effects

- Gradient headers for visual appeal- Gradient headers for visual appeal



### 6. **API Setu Integration**### 6. **API Setu Integration**

- Built with API integration architecture- Information section about API Setu

- Ready for connection to government API Setu portal- Direct link to API Setu portal

- Fallback to static data when API is unavailable- Foundation for future API integration



## Usage Guide## How to Access



### For ASHA Workers### Navigation

1. Click on **"SurakshLink"** (सुरक्षा लिंक) in the top navigation bar1. Click on **"SurakshLink"** (सुरक्षा लिंक) in the top navigation bar

2. Browse through available schemes2. The icon shows a shield (🛡️) representing protection and security

3. Use search bar to find specific schemes

4. Filter by category to narrow down options### Using the Page

5. Read details about each scheme1. **Browse All Schemes**: View all 12 government schemes by default

6. Click "Apply Now" button to visit the official application portal2. **Search**: Type scheme name in the search bar

7. Share scheme information with village residents3. **Filter by Category**: Click category buttons to filter schemes

4. **Apply for Scheme**: Click "Apply Now" button on any scheme card

### For Administrators5. **Learn About API Setu**: Read information at the bottom of the page

1. Access the SurakshLink component

2. Update scheme data as needed## Technical Implementation

3. Configure API connection (in Phase 2)

4. Manage translations for bilingual support### Files Created

1. **SurakshLink.js** (`/src/components/SurakshLink.js`)

## Technical Details   - Main React component

   - State management for search and filters

### File Structure   - Scheme data array

1. **SurakshLink.js** (`/src/components/SurakshLink.js`)   - Category definitions

   - Main component with search, filter and display logic

   - Static scheme data definition2. **SurakshLink.css** (`/src/components/SurakshLink.css`)

   - Responsive UI implementation   - Complete styling

      - Responsive design

2. **SurakshLink.css** (`/src/components/SurakshLink.css`)   - Animations and transitions

   - Styling for all SurakshLink components   - Category-specific colors

   - Responsive design breakpoints

   - Animation definitions### Files Modified

1. **App.js**

### Integration Points   - Added SurakshLink import

1. **App.js**   - Added route: `/surakshlink`

   - Added SurakshLink import

   - Added route: `/surakshlink`2. **Navigation.js**

   - Added FaShieldAlt icon import

2. **Navigation.js**   - Added SurakshLink nav item between Records and Visit Schedule

   - Added SurakshLink nav item between Records and Visit Schedule

   ### Route

### Routing- **Path**: `/surakshlink`

- **Path**: `/surakshlink`- **Access**: Through navigation bar or direct URL

- **Component**: `<SurakshLink language={language} />`

## Schemes Included

### Component Structure

1. **Header Section**### Health (2 schemes)

   - Title1. **Ayushman Bharat PM-JAY**: ₹5 lakhs health insurance

   - Subtitle2. **National Health Mission**: Comprehensive health services

   - Description

### Maternal & Child (4 schemes)

2. **Search & Filter Section**1. **Janani Suraksha Yojana**: Cash for institutional delivery

   - Search input with icon2. **PM Matru Vandana Yojana**: ₹5,000 for first birth

   - Category filter buttons3. **Mission Indradhanush**: Immunization program

4. **RBSK**: Child health screening

3. **Schemes Grid**

   - Dynamic scheme cards### Insurance (2 schemes)

   - Result count1. **PM Suraksha Bima Yojana**: ₹2 lakhs accident insurance

   - Empty state for no results2. **PM Jeevan Jyoti Bima Yojana**: ₹2 lakhs life insurance



4. **Scheme Card**### Other (4 schemes)

   - Colored icon header1. **PM Awas Yojana**: Housing assistance

   - Scheme title2. **National Food Security Act**: Subsidized food grains

   - Description3. **Beti Bachao Beti Padhao**: Girl child welfare

   - Eligibility box4. **PM-KISAN**: ₹6,000 annual farmer support

   - Apply button

## Future Enhancements

5. **API Setu Info**

   - Information about API Setu### Phase 1 (Current)

   - Link to official portal- ✅ Static scheme database

- ✅ Search and filter functionality

### Data Model- ✅ Bilingual support

Each scheme object contains:- ✅ Direct application links

```javascript

{### Phase 2 (Planned)

  id: Number,- 🔄 API Setu integration for real-time scheme updates

  name: String,- 🔄 Scheme eligibility checker

  nameHindi: String,- 🔄 Application status tracking

  category: String,- 🔄 Personalized scheme recommendations

  description: String,

  descriptionHindi: String,### Phase 3 (Future)

  eligibility: String,- 📋 Scheme application form filling assistance

  eligibilityHindi: String,- 📊 Analytics on scheme awareness and applications

  applyLink: String,- 🔔 New scheme notifications

  icon: ReactComponent,- 📱 Scheme beneficiary management

  color: String

}## Benefits for ASHA Workers

```

1. **Quick Reference**: Instant access to government schemes without internet research

### Responsive Design2. **Community Service**: Help villagers find relevant schemes

- **Desktop**: 3-column grid3. **Awareness Building**: Educate communities about available benefits

- **Tablet**: 2-column grid  4. **Direct Access**: One-click access to official application portals

- **Mobile**: 1-column grid5. **Language Support**: Explain schemes in local language (Hindi)

- Adaptive header and filter layout for smaller screens

## Benefits for Communities

## Future Enhancements (Phase 2)

1. **Live API Integration**:1. **Increased Awareness**: Learn about available government benefits

   - Connect to government API Setu2. **Easy Access**: Direct links to application portals

   - Real-time scheme data updates3. **Complete Information**: Eligibility criteria clearly stated

   - Error handling and fallback mechanism4. **Trust**: Official government schemes with verified information

5. **Healthcare Access**: Find health insurance and maternal care programs

2. **Enhanced Search**:

   - Fuzzy search capabilities## API Setu Information

   - Search by eligibility criteria

   - Voice search integrationAPI Setu is a Government of India initiative to simplify digital access to government services. The platform integrates various government APIs to enable:

- Easy discovery of government schemes

3. **User Personalization**:- Unified access to multiple government services

   - Favorite schemes- Digital transformation of government processes

   - Recently viewed schemes- Better citizen services delivery

   - Personalized recommendations

**Official Website**: https://www.apisetu.gov.in/

4. **Offline Support**:

   - Caching mechanism for offline access## Technical Notes

   - Sync when back online

### Dependencies Used

5. **Advanced Filtering**:- `react`: Core framework

   - Filter by eligibility- `react-router-dom`: Navigation and routing

   - Filter by benefit amount- `framer-motion`: Animations

   - Location-based filtering- `react-icons`: Icon library (FaShieldAlt for nav)

- `react-toastify`: Notifications

## Conclusion- `LanguageProvider`: Custom context for bilingual support

SurakshLink provides a valuable resource for ASHA workers to connect rural communities with government welfare schemes. The clean interface and comprehensive information make it easy to find and share relevant programs with those who need them most.

### State Management

## Quick Start Guide- `searchQuery`: Current search text

1. Navigate to the SurakshLink feature via the nav bar- `selectedCategory`: Active filter category

2. Review component code in `/src/components/SurakshLink.js`- `schemes`: Filtered list of schemes

3. View the component in action at the `/surakshlink` route- `loading`: Future use for API calls

4. Explore the various schemes and filtering capabilities
### Data Structure
Each scheme object contains:
```javascript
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
  color: string (hex)
}
```

## Support & Documentation

For questions or issues:
1. Check this documentation
2. Review component code in `/src/components/SurakshLink.js`
3. Test search and filter functionality
4. Verify all external links work

## Changelog

### Version 1.0.0 (Current)
- Initial release
- 12 government schemes
- Search and filter functionality
- Bilingual support (English/Hindi)
- Responsive design
- Direct application links
- API Setu information section

---

**Last Updated**: December 2024
**Component**: SurakshLink
**Status**: Production Ready ✅
