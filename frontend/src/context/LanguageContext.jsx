import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const TRANSLATIONS = {
  en: {
    // Navigation & General
    brandName: 'HealthForecast AI',
    brandTagline: 'Hospital Readmission & Risk Intelligence',
    dashboard: 'Dashboard',
    patients: 'Patient Roster',
    riskAssessment: 'Risk Assessment',
    whatIfSimulator: 'What-If Simulator',
    timeline: 'Health Timeline',
    followups: 'Follow-Up Schedule',
    careGaps: 'Care Gaps',
    dischargeChecklist: 'Discharge Readiness',
    departments: 'Department Analytics',
    treatments: 'Treatment Outcomes',
    populationHealth: 'Population Health',
    reports: 'Executive Reports',
    datasetIngestion: 'Data Ingestion',
    userManagement: 'User Management',
    systemSettings: 'System Settings',
    auditLogs: 'Audit Logs',
    modelManagement: 'Engine Calibration',
    epidemiology: 'Epidemiological Trends',
    cohortExplorer: 'Cohort Explorer',
    exportDataset: 'Export Dataset',
    logout: 'Sign Out',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    language: 'Language',
    
    // Status & Badges
    highRisk: 'High Risk',
    mediumRisk: 'Medium Risk',
    lowRisk: 'Low Risk',
    readyForDischarge: 'Ready for Discharge',
    pendingReview: 'Pending Review',
    actionRequired: 'Action Required',
    optimized: 'Optimized',
    active: 'Active',
    completed: 'Completed',
    scheduled: 'Scheduled',
    
    // Metrics & Headers
    clinicalWorkstation: 'Clinical Workstation',
    assignedPatients: 'Assigned Patients',
    criticalAttention: 'Critical Attention Required',
    totalAnalyzed: 'Total Patients Analyzed',
    readmissionProbability: 'Readmission Probability',
    riskTier: 'Risk Classification',
    confidenceScore: 'Calibration Index',
    contributingFactors: 'Clinical Risk Factors',
    recommendations: 'Care Protocol Directives',
    
    // Actions
    searchPlaceholder: 'Search by patient name, MRN, or diagnosis...',
    exportCSV: 'Export CSV',
    generatePDF: 'Generate PDF Report',
    runAssessment: 'Run AI Risk Assessment',
    simulateIntervention: 'Simulate Intervention',
    viewDossier: 'Open Dossier',
    refresh: 'Refresh Data',
    saveChanges: 'Save Changes',
    close: 'Close',
  },
  es: {
    brandName: 'HealthForecast AI',
    brandTagline: 'Inteligencia de Riesgo y Readmisión Hospitalaria',
    dashboard: 'Panel de Control',
    patients: 'Lista de Pacientes',
    riskAssessment: 'Evaluación de Riesgo',
    whatIfSimulator: 'Simulador Qué-Pasaría-Si',
    timeline: 'Cronología Clínica',
    followups: 'Citas de Seguimiento',
    careGaps: 'Brechas de Atención',
    dischargeChecklist: 'Preparación de Alta',
    departments: 'Análisis de Departamentos',
    treatments: 'Eficacia de Tratamientos',
    populationHealth: 'Salud Poblacional',
    reports: 'Informes Ejecutivos',
    datasetIngestion: 'Ingesta de Datos',
    userManagement: 'Gestión de Usuarios',
    systemSettings: 'Configuración del Sistema',
    auditLogs: 'Registros de Auditoría',
    modelManagement: 'Calibración de Motor',
    epidemiology: 'Tendencias Epidemiológicas',
    cohortExplorer: 'Explorador de Cohortes',
    exportDataset: 'Exportar Datos',
    logout: 'Cerrar Sesión',
    lightMode: 'Modo Claro',
    darkMode: 'Modo Oscuro',
    language: 'Idioma',

    highRisk: 'Riesgo Alto',
    mediumRisk: 'Riesgo Medio',
    lowRisk: 'Riesgo Bajo',
    readyForDischarge: 'Listo para Alta',
    pendingReview: 'Revisión Pendiente',
    actionRequired: 'Acción Requerida',
    optimized: 'Optimizado',
    active: 'Activo',
    completed: 'Completado',
    scheduled: 'Programado',

    clinicalWorkstation: 'Estación Clínica',
    assignedPatients: 'Pacientes Asignados',
    criticalAttention: 'Atención Crítica Requerida',
    totalAnalyzed: 'Total Pacientes Analizados',
    readmissionProbability: 'Probabilidad de Readmisión',
    riskTier: 'Clasificación de Riesgo',
    confidenceScore: 'Índice de Calibración',
    contributingFactors: 'Factores de Riesgo Clínico',
    recommendations: 'Directrices del Protocolo',

    searchPlaceholder: 'Buscar por paciente, historial o diagnóstico...',
    exportCSV: 'Exportar CSV',
    generatePDF: 'Generar Informe PDF',
    runAssessment: 'Evaluar Riesgo IA',
    simulateIntervention: 'Simular Intervención',
    viewDossier: 'Ver Expediente',
    refresh: 'Actualizar',
    saveChanges: 'Guardar Cambios',
    close: 'Cerrar',
  },
  fr: {
    brandName: 'HealthForecast AI',
    brandTagline: 'Intelligence du Risque et Réadmission Hospitalière',
    dashboard: 'Tableau de Bord',
    patients: 'Dossiers Patients',
    riskAssessment: 'Évaluation des Risques',
    whatIfSimulator: 'Simulateur d’Hypothèses',
    timeline: 'Chronologie Médicale',
    followups: 'Suivi Post-Sortie',
    careGaps: 'Lacunes de Soins',
    dischargeChecklist: 'Préparation à la Sortie',
    departments: 'Analytique des Services',
    treatments: 'Efficacité des Traitements',
    populationHealth: 'Santé de la Population',
    reports: 'Rapports Exécutifs',
    datasetIngestion: 'Importation des Données',
    userManagement: 'Gestion des Utilisateurs',
    systemSettings: 'Paramètres Système',
    auditLogs: 'Journaux d’Audit',
    modelManagement: 'Étalonnage du Moteur',
    epidemiology: 'Tendances Épidémiologiques',
    cohortExplorer: 'Explorateur de Cohortes',
    exportDataset: 'Exporter les Données',
    logout: 'Déconnexion',
    lightMode: 'Mode Clair',
    darkMode: 'Mode Sombre',
    language: 'Langue',

    highRisk: 'Risque Élevé',
    mediumRisk: 'Risque Modéré',
    lowRisk: 'Risque Faible',
    readyForDischarge: 'Prêt pour la Sortie',
    pendingReview: 'Examen Requis',
    actionRequired: 'Action Requise',
    optimized: 'Optimisé',
    active: 'Actif',
    completed: 'Terminé',
    scheduled: 'Planifié',

    clinicalWorkstation: 'Poste Clinique',
    assignedPatients: 'Patients Assignés',
    criticalAttention: 'Attention Critique Requise',
    totalAnalyzed: 'Total Patients Analysés',
    readmissionProbability: 'Probabilité de Réadmission',
    riskTier: 'Classification du Risque',
    confidenceScore: 'Indice d’Étalonnage',
    contributingFactors: 'Facteurs de Risque Cliniques',
    recommendations: 'Directives Thérapeutiques',

    searchPlaceholder: 'Rechercher patient, dossier ou diagnostic...',
    exportCSV: 'Exporter CSV',
    generatePDF: 'Générer Rapport PDF',
    runAssessment: 'Lancer Évaluation IA',
    simulateIntervention: 'Simuler Intervention',
    viewDossier: 'Consulter Dossier',
    refresh: 'Actualiser',
    saveChanges: 'Enregistrer',
    close: 'Fermer',
  },
  hi: {
    brandName: 'HealthForecast AI',
    brandTagline: 'अस्पताल पुन: प्रवेश और रोगी जोखिम विश्लेषण',
    dashboard: 'डैशबोर्ड',
    patients: 'रोगी सूची',
    riskAssessment: 'जोखिम मूल्यांकन',
    whatIfSimulator: 'व्हाट-इफ सिम्युलेटर',
    timeline: 'स्वास्थ्य समयरेखा',
    followups: 'फॉलो-अप अनुसूची',
    careGaps: 'देखभाल अंतराल',
    dischargeChecklist: 'डिस्चार्ज तत्परता',
    departments: 'विभाग विश्लेषण',
    treatments: 'उपचार प्रभावशीलता',
    populationHealth: 'जनसंख्या स्वास्थ्य',
    reports: 'प्रबंधन रिपोर्ट',
    datasetIngestion: 'डेटा आयात',
    userManagement: 'उपयोगकर्ता प्रबंधन',
    systemSettings: 'सिस्टम सेटिंग्स',
    auditLogs: 'ऑडिट लॉग',
    modelManagement: 'इंजन अंशांकन',
    epidemiology: 'महामारी विज्ञान रुझान',
    cohortExplorer: 'कोहोर्ट एक्सप्लोरर',
    exportDataset: 'डेटा निर्यात',
    logout: 'लॉग आउट',
    lightMode: 'लाइट मोड',
    darkMode: 'डार्क मोड',
    language: 'भाषा',

    highRisk: 'उच्च जोखिम',
    mediumRisk: 'मध्यम जोखिम',
    lowRisk: 'कम जोखिम',
    readyForDischarge: 'डिस्चार्ज के लिए तैयार',
    pendingReview: 'समीक्षा लंबित',
    actionRequired: 'कार्रवाई आवश्यक',
    optimized: 'अनुकूलित',
    active: 'सक्रिय',
    completed: 'पूर्ण',
    scheduled: 'निर्धारित',

    clinicalWorkstation: 'क्लिनिकल वर्कस्टेशन',
    assignedPatients: 'आवंटित रोगी',
    criticalAttention: 'महत्वपूर्ण ध्यान आवश्यक',
    totalAnalyzed: 'कुल विश्लेषित रोगी',
    readmissionProbability: 'पुन: प्रवेश संभावना',
    riskTier: 'जोखिम श्रेणी',
    confidenceScore: 'अंशांकन सूचकांक',
    contributingFactors: 'क्लिनिकल कारक',
    recommendations: 'देखभाल प्रोटोकॉल',

    searchPlaceholder: 'नाम, एमआरएन या निदान से खोजें...',
    exportCSV: 'सीएसवी निर्यात',
    generatePDF: 'पीडीएफ रिपोर्ट बनाएं',
    runAssessment: 'एआई जोखिम जांचें',
    simulateIntervention: 'हस्तक्षेप अनुकरण',
    viewDossier: 'दस्तावेज देखें',
    refresh: 'ताज़ा करें',
    saveChanges: 'सुरक्षित करें',
    close: 'बंद करें',
  },
  de: {
    brandName: 'HealthForecast AI',
    brandTagline: 'Krankenhaus-Wiederaufnahme & Risikointelligenz',
    dashboard: 'Übersicht',
    patients: 'Patientenakte',
    riskAssessment: 'Risikobewertung',
    whatIfSimulator: 'Was-Wäre-Wenn-Simulator',
    timeline: 'Gesundheits-Zeitachse',
    followups: 'Nachsorgetermine',
    careGaps: 'Versorgungslücken',
    dischargeChecklist: 'Entlassbereitschaft',
    departments: 'Abteilungsanalyse',
    treatments: 'Therapieergebnisse',
    populationHealth: 'Bevölkerungsgesundheit',
    reports: 'Managementberichte',
    datasetIngestion: 'Datenimport',
    userManagement: 'Benutzerverwaltung',
    systemSettings: 'Systemkonfiguration',
    auditLogs: 'Audit-Protokolle',
    modelManagement: 'Engine-Kalibrierung',
    epidemiology: 'Epidemiologische Trends',
    cohortExplorer: 'Kohorten-Explorer',
    exportDataset: 'Datensatz Exportieren',
    logout: 'Abmelden',
    lightMode: 'Heller Modus',
    darkMode: 'Dunkler Modus',
    language: 'Sprache',

    highRisk: 'Hohes Risiko',
    mediumRisk: 'Mittleres Risiko',
    lowRisk: 'Geringes Risiko',
    readyForDischarge: 'Bereit zur Entlassung',
    pendingReview: 'Überprüfung Ausstehend',
    actionRequired: 'Handlung Erforderlich',
    optimized: 'Optimiert',
    active: 'Aktiv',
    completed: 'Abgeschlossen',
    scheduled: 'Geplant',

    clinicalWorkstation: 'Klinischer Arbeitsplatz',
    assignedPatients: 'Zugewiesene Patienten',
    criticalAttention: 'Kritische Aufmerksamkeit Erforderlich',
    totalAnalyzed: 'Gesamt Analysierte Patienten',
    readmissionProbability: 'Wiederaufnahmewahrscheinlichkeit',
    riskTier: 'Risikoklassifizierung',
    confidenceScore: 'Kalibrierungsindex',
    contributingFactors: 'Klinische Einflussfaktoren',
    recommendations: 'Versorgungsempfehlungen',

    searchPlaceholder: 'Nach Name, MRN oder Diagnose suchen...',
    exportCSV: 'CSV Exportieren',
    generatePDF: 'PDF-Bericht Erstellen',
    runAssessment: 'KI-Risikobewertung Starten',
    simulateIntervention: 'Intervention Simulieren',
    viewDossier: 'Akte Öffnen',
    refresh: 'Aktualisieren',
    saveChanges: 'Speichern',
    close: 'Schließen',
  }
};

export const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
];

export const LanguageProvider = ({ children }) => {
  const [currentLang, setCurrentLang] = useState(() => {
    return localStorage.getItem('hf_lang') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('hf_lang', currentLang);
  }, [currentLang]);

  const t = (key, fallback = '') => {
    const langDict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    if (langDict[key]) return langDict[key];
    if (TRANSLATIONS.en[key]) return TRANSLATIONS.en[key];
    return fallback || key;
  };

  const changeLanguage = (code) => {
    if (TRANSLATIONS[code]) {
      setCurrentLang(code);
    }
  };

  return (
    <LanguageContext.Provider value={{ currentLang, changeLanguage, t, languages: LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
