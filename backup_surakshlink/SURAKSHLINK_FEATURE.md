# SurakshLink - Government Schemes Portal

## Overview
SurakshLink is a new feature added to the ASHA Worker application that provides easy access to government schemes and benefits. This feature helps ASHA workers quickly find and understand various government programs that can benefit the rural communities they serve.

## Features

### 1. **Comprehensive Scheme Database**
- 12 government schemes covering multiple categories:
  - Health schemes (Ayushman Bharat, National Health Mission)
  - Maternal & child welfare (Janani Suraksha Yojana, PMMVY, Mission Indradhanush, RBSK)
  - Insurance schemes (PMSBY, PMJJBY)
  - Housing (Pradhan Mantri Awas Yojana)
  - Food security (National Food Security Act)
  - Education (Beti Bachao Beti Padhao)
  - Financial aid (PM-KISAN)

### 2. **Smart Search & Filtering**
- **Search Bar**: Search schemes by name in English or Hindi
- **Category Filters**: Filter by scheme type:
  - All Schemes
  - Health
  - Maternal & Child
  - Child Welfare
  - Insurance
  - Housing
  - Food Security
  - Education
  - Financial Aid

### 3. **Bilingual Support**
- Full English and Hindi translations
- Automatic language switching based on app language preference
- Hindi font support for better readability

### 4. **Detailed Scheme Information**
Each scheme card displays:
- **Name**: In both English and Hindi
- **Description**: What the scheme provides
- **Eligibility**: Who can apply
- **Apply Button**: Direct link to official government application portal

### 5. **Visual Design**
- Color-coded scheme cards for easy identification
- Icon-based categorization
- Responsive design for mobile and desktop
- Smooth animations and hover effects
- Gradient headers for visual appeal

### 6. **API Setu Integration**
- Information section about API Setu
- Direct link to API Setu portal
- Foundation for future API integration

## How to Access

### Navigation
1. Click on **"SurakshLink"** (सुरक्षा लिंक) in the top navigation bar
2. The icon shows a shield (🛡️) representing protection and security

### Using the Page
1. **Browse All Schemes**: View all 12 government schemes by default
2. **Search**: Type scheme name in the search bar
3. **Filter by Category**: Click category buttons to filter schemes
4. **Apply for Scheme**: Click "Apply Now" button on any scheme card
5. **Learn About API Setu**: Read information at the bottom of the page

## Technical Implementation

### Files Created
1. **SurakshLink.js** (`/src/components/SurakshLink.js`)
   - Main React component
   - State management for search and filters
   - Scheme data array
   - Category definitions

2. **SurakshLink.css** (`/src/components/SurakshLink.css`)
   - Complete styling
   - Responsive design
   - Animations and transitions
   - Category-specific colors

### Files Modified
1. **App.js**
   - Added SurakshLink import
   - Added route: `/surakshlink`

2. **Navigation.js**
   - Added FaShieldAlt icon import
   - Added SurakshLink nav item between Records and Visit Schedule

### Route
- **Path**: `/surakshlink`
- **Access**: Through navigation bar or direct URL

## Schemes Included

### Health (2 schemes)
1. **Ayushman Bharat PM-JAY**: ₹5 lakhs health insurance
2. **National Health Mission**: Comprehensive health services

### Maternal & Child (4 schemes)
1. **Janani Suraksha Yojana**: Cash for institutional delivery
2. **PM Matru Vandana Yojana**: ₹5,000 for first birth
3. **Mission Indradhanush**: Immunization program
4. **RBSK**: Child health screening

### Insurance (2 schemes)
1. **PM Suraksha Bima Yojana**: ₹2 lakhs accident insurance
2. **PM Jeevan Jyoti Bima Yojana**: ₹2 lakhs life insurance

### Other (4 schemes)
1. **PM Awas Yojana**: Housing assistance
2. **National Food Security Act**: Subsidized food grains
3. **Beti Bachao Beti Padhao**: Girl child welfare
4. **PM-KISAN**: ₹6,000 annual farmer support

## Future Enhancements

### Phase 1 (Current)
- ✅ Static scheme database
- ✅ Search and filter functionality
- ✅ Bilingual support
- ✅ Direct application links

### Phase 2 (Planned)
- 🔄 API Setu integration for real-time scheme updates
- 🔄 Scheme eligibility checker
- 🔄 Application status tracking
- 🔄 Personalized scheme recommendations

### Phase 3 (Future)
- 📋 Scheme application form filling assistance
- 📊 Analytics on scheme awareness and applications
- 🔔 New scheme notifications
- 📱 Scheme beneficiary management

## Benefits for ASHA Workers

1. **Quick Reference**: Instant access to government schemes without internet research
2. **Community Service**: Help villagers find relevant schemes
3. **Awareness Building**: Educate communities about available benefits
4. **Direct Access**: One-click access to official application portals
5. **Language Support**: Explain schemes in local language (Hindi)

## Benefits for Communities

1. **Increased Awareness**: Learn about available government benefits
2. **Easy Access**: Direct links to application portals
3. **Complete Information**: Eligibility criteria clearly stated
4. **Trust**: Official government schemes with verified information
5. **Healthcare Access**: Find health insurance and maternal care programs

## API Setu Information

API Setu is a Government of India initiative to simplify digital access to government services. The platform integrates various government APIs to enable:
- Easy discovery of government schemes
- Unified access to multiple government services
- Digital transformation of government processes
- Better citizen services delivery

**Official Website**: https://www.apisetu.gov.in/

## Technical Notes

### Dependencies Used
- `react`: Core framework
- `react-router-dom`: Navigation and routing
- `framer-motion`: Animations
- `react-icons`: Icon library (FaShieldAlt for nav)
- `react-toastify`: Notifications
- `LanguageProvider`: Custom context for bilingual support

### State Management
- `searchQuery`: Current search text
- `selectedCategory`: Active filter category
- `schemes`: Filtered list of schemes
- `loading`: Future use for API calls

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
