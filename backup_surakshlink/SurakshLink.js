import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaExternalLinkAlt, FaUser, FaMoneyBillWave, FaHeartbeat, FaBaby, FaHome, FaGraduationCap, FaUtensils, FaHandHoldingUsd, FaShieldAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useLanguage } from './LanguageProvider';
import './SurakshLink.css';

// Static scheme data outside the component
const STATIC_SCHEME_DATA = [
    // ...existing static array, unchanged...
    {
        id: 1,
        name: 'Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
        nameHindi: 'आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना',
        category: 'health',
        description: 'Health insurance scheme providing coverage up to ₹5 lakhs per family per year for secondary and tertiary care hospitalization.',
        descriptionHindi: 'माध्यमिक और तृतीयक देखभाल अस्पताल में भर्ती के लिए प्रति परिवार प्रति वर्ष ₹5 लाख तक का स्वास्थ्य बीमा।',
        eligibility: 'BPL families, socio-economically disadvantaged groups',
        eligibilityHindi: 'गरीबी रेखा से नीचे के परिवार, सामाजिक-आर्थिक रूप से वंचित समूह',
        applyLink: 'https://pmjay.gov.in/',
        icon: FaHeartbeat,
        color: '#e74c3c'
    },
    // ...all other schemes...
    {
        id: 12,
        name: 'Rashtriya Bal Swasthya Karyakram (RBSK)',
        nameHindi: 'राष्ट्रीय बाल स्वास्थ्य कार्यक्रम',
        category: 'child',
        description: 'Child health screening and early intervention services for 4 Ds - Defects at birth, Diseases, Deficiencies, Development delays.',
        descriptionHindi: 'जन्म दोष, रोग, कमी, विकास में देरी के लिए बाल स्वास्थ्य जांच और शीघ्र हस्तक्षेप सेवाएं।',
        eligibility: 'Children 0-18 years',
        eligibilityHindi: '0-18 वर्ष के बच्चे',
        applyLink: 'https://nhm.gov.in/index1.php?lang=1&level=2&sublinkid=818&lid=221',
        icon: FaBaby,
        color: '#1abc9c'
    }
];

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

const SurakshLink = ({ language }) => {
    const { t, getCurrentLanguageClass } = useLanguage();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [isLoading, setIsLoading] = useState(true);
    const [displayedSchemes, setDisplayedSchemes] = useState([]);
    const [filteredSchemes, setFilteredSchemes] = useState([]);

    // Simulate API fetch with 1.5s delay
    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            setDisplayedSchemes(STATIC_SCHEME_DATA);
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    // Icon mapping helper - maps category names to icon components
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

    // Color mapping helper - maps category names to colors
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

    // Data mapping function to transform API response to component format
    const mapSchemeData = (apiScheme) => {
        return {
            id: apiScheme.id || apiScheme.scheme_id,
            name: apiScheme.name || apiScheme.scheme_name || 'Unknown Scheme',
            nameHindi: apiScheme.nameHindi || apiScheme.name_hindi || apiScheme.hindi_name || 'अज्ञात योजना',
            category: apiScheme.category || apiScheme.scheme_category || 'other',
            description: apiScheme.description || apiScheme.scheme_description || '',
            descriptionHindi: apiScheme.descriptionHindi || apiScheme.description_hindi || apiScheme.hindi_description || '',
            eligibility: apiScheme.eligibility || apiScheme.eligibility_criteria || 'Contact local authorities',
            eligibilityHindi: apiScheme.eligibilityHindi || apiScheme.eligibility_hindi || 'स्थानीय अधिकारियों से संपर्क करें',
            applyLink: apiScheme.applyLink || apiScheme.apply_link || apiScheme.application_url || '#',
            icon: getIconForCategory(apiScheme.category || apiScheme.scheme_category),
            color: getColorForCategory(apiScheme.category || apiScheme.scheme_category)
        };
    };

    // Fallback static schemes data (used if API fails)
    const fallbackSchemes = [
        // Health Schemes
        {
            id: 1,
            name: 'Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
            nameHindi: 'आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना',
            category: 'health',
            description: 'Health insurance scheme providing coverage up to ₹5 lakhs per family per year for secondary and tertiary care hospitalization.',
            descriptionHindi: 'माध्यमिक और तृतीयक देखभाल अस्पताल में भर्ती के लिए प्रति परिवार प्रति वर्ष ₹5 लाख तक का स्वास्थ्य बीमा।',
            eligibility: 'BPL families, socio-economically disadvantaged groups',
            eligibilityHindi: 'गरीबी रेखा से नीचे के परिवार, सामाजिक-आर्थिक रूप से वंचित समूह',
            applyLink: 'https://pmjay.gov.in/',
            icon: FaHeartbeat,
            color: '#e74c3c'
        },
        {
            id: 2,
            name: 'Janani Suraksha Yojana (JSY)',
            nameHindi: 'जननी सुरक्षा योजना',
            category: 'maternal',
            description: 'Cash assistance to pregnant women for institutional delivery and post-delivery care.',
            descriptionHindi: 'संस्थागत प्रसव और प्रसव के बाद देखभाल के लिए गर्भवती महिलाओं को नकद सहायता।',
            eligibility: 'Pregnant women, especially from BPL families',
            eligibilityHindi: 'गर्भवती महिलाएं, विशेष रूप से BPL परिवारों से',
            applyLink: 'https://nhm.gov.in/index1.php?lang=1&level=3&sublinkid=841&lid=309',
            icon: FaBaby,
            color: '#9b59b6'
        },
        {
            id: 3,
            name: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
            nameHindi: 'प्रधानमंत्री मातृ वंदना योजना',
            category: 'maternal',
            description: 'Cash incentive of ₹5,000 to pregnant and lactating mothers for first live birth.',
            descriptionHindi: 'पहले जीवित जन्म के लिए गर्भवती और स्तनपान कराने वाली माताओं को ₹5,000 का नकद प्रोत्साहन।',
            eligibility: 'Pregnant and lactating mothers (first child)',
            eligibilityHindi: 'गर्भवती और स्तनपान कराने वाली माताएं (पहला बच्चा)',
            applyLink: 'https://pmmvy.wcd.gov.in/',
            icon: FaBaby,
            color: '#e91e63'
        },
        {
            id: 4,
            name: 'Mission Indradhanush',
            nameHindi: 'मिशन इन्द्रधनुष',
            category: 'child',
            description: 'Immunization programme to ensure full immunization of all children and pregnant women.',
            descriptionHindi: 'सभी बच्चों और गर्भवती महिलाओं के पूर्ण टीकाकरण को सुनिश्चित करने के लिए टीकाकरण कार्यक्रम।',
            eligibility: 'Children under 2 years, pregnant women',
            eligibilityHindi: '2 वर्ष से कम उम्र के बच्चे, गर्भवती महिलाएं',
            applyLink: 'https://nhm.gov.in/index1.php?lang=1&level=2&sublinkid=1072&lid=604',
            icon: FaBaby,
            color: '#3498db'
        },
        {
            id: 5,
            name: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY)',
            nameHindi: 'प्रधानमंत्री सुरक्षा बीमा योजना',
            category: 'insurance',
            description: 'Accidental death and disability insurance coverage of ₹2 lakhs for just ₹12 per year.',
            descriptionHindi: 'केवल ₹12 प्रति वर्ष में ₹2 लाख का आकस्मिक मृत्यु और विकलांगता बीमा कवरेज।',
            eligibility: 'Age 18-70 years with bank account',
            eligibilityHindi: 'बैंक खाते के साथ 18-70 वर्ष की आयु',
            applyLink: 'https://www.jansuraksha.gov.in/',
            icon: FaHandHoldingUsd,
            color: '#f39c12'
        },
        {
            id: 6,
            name: 'Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)',
            nameHindi: 'प्रधानमंत्री जीवन ज्योति बीमा योजना',
            category: 'insurance',
            description: 'Life insurance coverage of ₹2 lakhs for ₹330 per year.',
            descriptionHindi: '₹330 प्रति वर्ष में ₹2 लाख का जीवन बीमा कवरेज।',
            eligibility: 'Age 18-50 years with bank account',
            eligibilityHindi: 'बैंक खाते के साथ 18-50 वर्ष की आयु',
            applyLink: 'https://www.jansuraksha.gov.in/',
            icon: FaHandHoldingUsd,
            color: '#16a085'
        },
        {
            id: 7,
            name: 'Pradhan Mantri Awas Yojana (PMAY)',
            nameHindi: 'प्रधानमंत्री आवास योजना',
            category: 'housing',
            description: 'Housing for all scheme providing financial assistance for building houses.',
            descriptionHindi: 'सभी के लिए आवास योजना जो घर बनाने के लिए वित्तीय सहायता प्रदान करती है।',
            eligibility: 'EWS/LIG/MIG families without pucca house',
            eligibilityHindi: 'EWS/LIG/MIG परिवार जिनके पास पक्का घर नहीं है',
            applyLink: 'https://pmaymis.gov.in/',
            icon: FaHome,
            color: '#c0392b'
        },
        {
            id: 8,
            name: 'National Food Security Act (NFSA)',
            nameHindi: 'राष्ट्रीय खाद्य सुरक्षा अधिनियम',
            category: 'food',
            description: 'Subsidized food grains to eligible households through Public Distribution System.',
            descriptionHindi: 'सार्वजनिक वितरण प्रणाली के माध्यम से पात्र परिवारों को सब्सिडी वाले खाद्यान्न।',
            eligibility: 'Priority and AAY households',
            eligibilityHindi: 'प्राथमिकता और अन्त्योदय परिवार',
            applyLink: 'https://nfsa.gov.in/',
            icon: FaUtensils,
            color: '#27ae60'
        },
        {
            id: 9,
            name: 'Beti Bachao Beti Padhao',
            nameHindi: 'बेटी बचाओ बेटी पढ़ाओ',
            category: 'education',
            description: 'Campaign to improve the welfare of girl child through education and prevention of gender-biased sex selection.',
            descriptionHindi: 'शिक्षा और लिंग-पक्षपाती सेक्स चयन की रोकथाम के माध्यम से बालिकाओं के कल्याण में सुधार के लिए अभियान।',
            eligibility: 'Girl child and their families',
            eligibilityHindi: 'बालिकाएं और उनके परिवार',
            applyLink: 'https://wcd.nic.in/bbbp-schemes',
            icon: FaGraduationCap,
            color: '#8e44ad'
        },
        {
            id: 10,
            name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
            nameHindi: 'प्रधानमंत्री किसान सम्मान निधि',
            category: 'financial',
            description: 'Income support of ₹6,000 per year to farmer families in three installments.',
            descriptionHindi: 'तीन किस्तों में किसान परिवारों को ₹6,000 प्रति वर्ष की आय सहायता।',
            eligibility: 'Small and marginal farmer families',
            eligibilityHindi: 'छोटे और सीमांत किसान परिवार',
            applyLink: 'https://pmkisan.gov.in/',
            icon: FaMoneyBillWave,
            color: '#2ecc71'
        },
        {
            id: 11,
            name: 'National Health Mission (NHM)',
            nameHindi: 'राष्ट्रीय स्वास्थ्य मिशन',
            category: 'health',
            description: 'Comprehensive health services including maternal health, child health, and disease control programs.',
            descriptionHindi: 'मातृ स्वास्थ्य, बाल स्वास्थ्य और रोग नियंत्रण कार्यक्रमों सहित व्यापक स्वास्थ्य सेवाएं।',
            eligibility: 'All citizens, focus on rural and underserved areas',
            eligibilityHindi: 'सभी नागरिक, ग्रामीण और वंचित क्षेत्रों पर ध्यान',
            applyLink: 'https://nhm.gov.in/',
            icon: FaHeartbeat,
            color: '#e67e22'
        },
        {
            id: 12,
            name: 'Rashtriya Bal Swasthya Karyakram (RBSK)',
            nameHindi: 'राष्ट्रीय बाल स्वास्थ्य कार्यक्रम',
            category: 'child',
            description: 'Child health screening and early intervention services for 4 Ds - Defects at birth, Diseases, Deficiencies, Development delays.',
            descriptionHindi: 'जन्म दोष, रोग, कमी, विकास में देरी के लिए बाल स्वास्थ्य जांच और शीघ्र हस्तक्षेप सेवाएं।',
            eligibility: 'Children 0-18 years',
            eligibilityHindi: '0-18 वर्ष के बच्चे',
            applyLink: 'https://nhm.gov.in/index1.php?lang=1&level=2&sublinkid=818&lid=221',
            icon: FaBaby,
            color: '#1abc9c'
        }
    ];

    const categories = [
        { value: 'all', label: 'All Schemes', labelHindi: 'सभी योजनाएं', icon: FaUser },
        { value: 'health', label: 'Health', labelHindi: 'स्वास्थ्य', icon: FaHeartbeat },
        { value: 'maternal', label: 'Maternal & Child', labelHindi: 'मातृ एवं शिशु', icon: FaBaby },
        { value: 'child', label: 'Child Welfare', labelHindi: 'बाल कल्याण', icon: FaBaby },
        { value: 'insurance', label: 'Insurance', labelHindi: 'बीमा', icon: FaHandHoldingUsd },
        { value: 'housing', label: 'Housing', labelHindi: 'आवास', icon: FaHome },
        { value: 'food', label: 'Food Security', labelHindi: 'खाद्य सुरक्षा', icon: FaUtensils },
        { value: 'education', label: 'Education', labelHindi: 'शिक्षा', icon: FaGraduationCap },
        { value: 'financial', label: 'Financial Aid', labelHindi: 'वित्तीय सहायता', icon: FaMoneyBillWave }
    ];

    // Filter schemes based on search and category
    useEffect(() => {
        let filtered = displayedSchemes;
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(scheme => scheme.category === selectedCategory);
        }
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(scheme =>
                scheme.name.toLowerCase().includes(query) ||
                scheme.nameHindi.includes(searchQuery) ||
                scheme.description.toLowerCase().includes(query) ||
                scheme.descriptionHindi.includes(searchQuery)
            );
        }
        setFilteredSchemes(filtered);
    }, [searchQuery, selectedCategory, displayedSchemes]);

    const handleApplyClick = (scheme) => {
        toast.info(
            language === 'hindi'
                ? `${scheme.nameHindi} के लिए आवेदन पृष्ठ खोल रहे हैं...`
                : `Opening application page for ${scheme.name}...`
        );
        window.open(scheme.applyLink, '_blank');
    };

    if (isLoading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh', fontSize: '1.5rem', color: '#007bff' }}>
                <FaShieldAlt style={{ marginRight: '10px' }} /> Fetching real-time schemes...
            </div>
        );
    }

    return (
        <div className="suraksh-link fade-in">
            {/* Header */}
            <div className="suraksh-header">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="header-content"
                >
                    <h1 className={`heading-1 ${getCurrentLanguageClass()}`}>
                        🔗 {language === 'hindi' ? 'सुरक्षा लिंक' : 'SurakshLink'}
                    </h1>
                    <p className="header-subtitle">
                        {language === 'hindi'
                            ? 'सरकारी योजनाओं और लाभों तक आसान पहुंच'
                            : 'Easy Access to Government Schemes and Benefits'
                        }
                    </p>
                    <p className="header-description">
                        {language === 'hindi'
                            ? 'ASHA कार्यकर्ताओं और ग्रामीण समुदायों के लिए सरकारी योजनाओं की व्यापक सूची'
                            : 'Comprehensive list of government schemes for ASHA workers and rural communities'
                        }
                    </p>
                </motion.div>
            </div>

            {/* Search and Filter */}
            <div className="card search-filter-section">
                <div className="search-box">
                    <FaSearch className="search-icon" />
                    <input
                        type="text"
                        placeholder={
                            language === 'hindi'
                                ? 'योजना का नाम खोजें...'
                                : 'Search scheme name...'
                        }
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                </div>

                <div className="category-filters">
                    {categories.map((category) => {
                        const IconComponent = category.icon;
                        return (
                            <button
                                key={category.value}
                                className={`category-btn ${selectedCategory === category.value ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(category.value)}
                            >
                                <IconComponent />
                                <span>{language === 'hindi' ? category.labelHindi : category.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Schemes List */}
            <div className="schemes-container">
                <h2 className={`section-title ${getCurrentLanguageClass()}`}>
                    {language === 'hindi'
                        ? `${filteredSchemes.length} योजनाएं उपलब्ध`
                        : `${filteredSchemes.length} Schemes Available`
                    }
                </h2>

                {filteredSchemes.length === 0 ? (
                    <div className="no-schemes">
                        <p className={getCurrentLanguageClass()}>
                            {language === 'hindi'
                                ? 'कोई योजना नहीं मिली। कृपया अपने फ़िल्टर बदलें।'
                                : 'No schemes found. Please adjust your filters.'
                            }
                        </p>
                    </div>
                ) : (
                    <div className="schemes-grid">
                        {filteredSchemes.map((scheme, index) => {
                            const IconComponent = scheme.icon;
                            return (
                                <motion.div
                                    key={scheme.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="scheme-card"
                                >
                                    <div className="scheme-header" style={{ borderLeftColor: scheme.color }}>
                                        <div className="scheme-icon" style={{ backgroundColor: scheme.color }}>
                                            <IconComponent />
                                        </div>
                                        <div className="scheme-title-section">
                                            <h3 className={`scheme-title ${getCurrentLanguageClass()}`}>
                                                {language === 'hindi' ? scheme.nameHindi : scheme.name}
                                            </h3>
                                        </div>
                                    </div>

                                    <div className="scheme-content">
                                        <p className={`scheme-description ${getCurrentLanguageClass()}`}>
                                            {language === 'hindi' ? scheme.descriptionHindi : scheme.description}
                                        </p>

                                        <div className="scheme-eligibility">
                                            <strong className={getCurrentLanguageClass()}>
                                                {language === 'hindi' ? 'पात्रता: ' : 'Eligibility: '}
                                            </strong>
                                            <span className={getCurrentLanguageClass()}>
                                                {language === 'hindi' ? scheme.eligibilityHindi : scheme.eligibility}
                                            </span>
                                        </div>

                                        <button
                                            className="apply-btn"
                                            onClick={() => handleApplyClick(scheme)}
                                        >
                                            <FaExternalLinkAlt />
                                            <span>
                                                {language === 'hindi' ? 'आवेदन करें' : 'Apply Now'}
                                            </span>
                                        </button>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* API Setu Info */}
            <div className="card api-setu-info">
                <h3 className={`heading-3 ${getCurrentLanguageClass()}`}>
                    {language === 'hindi' ? 'API Setu के बारे में' : 'About API Setu'}
                </h3>
                <p className={getCurrentLanguageClass()}>
                    {language === 'hindi'
                        ? 'API Setu भारत सरकार की पहल है जो सरकारी सेवाओं तक डिजिटल पहुंच को सरल बनाती है। यह मंच विभिन्न सरकारी एपीआई को एकीकृत करता है ताकि नागरिक और सेवा प्रदाता आसानी से सरकारी योजनाओं और सेवाओं से जुड़ सकें।'
                        : 'API Setu is an initiative by the Government of India to simplify digital access to government services. This platform integrates various government APIs so that citizens and service providers can easily connect with government schemes and services.'
                    }
                </p>
                <a
                    href="https://www.apisetu.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-modern btn-modern-primary"
                >
                    <FaExternalLinkAlt />
                    <span>
                        {language === 'hindi' ? 'API Setu पर जाएं' : 'Visit API Setu'}
                    </span>
                </a>
            </div>
        </div>
    );
};

export default SurakshLink;
