import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      "home": "Home",
      "experiments": "Experiments",
      "inference": "Inference",
      "about": "About",
      "language": "Language",

      // Home Page
      "welcome": "Welcome to HRM",
      "appTitle": "Hierarchical Reasoning Model",
      "appDescription": "Advanced AI system for solving complex reasoning tasks including Sudoku, mazes, and ARC puzzles",
      "getStarted": "Get Started",
      "learnMore": "Learn More",

      // Features
      "features": "Features",
      "feature1Title": "Sudoku Solver",
      "feature1Desc": "Solve extreme difficulty 9x9 Sudoku puzzles with near-perfect accuracy",
      "feature2Title": "Maze Pathfinding",
      "feature2Desc": "Find optimal paths in large 30x30 mazes",
      "feature3Title": "ARC Intelligence",
      "feature3Desc": "Tackle Abstraction and Reasoning Corpus challenges",

      // Experiments
      "experimentsTitle": "Experiments",
      "createExperiment": "Create Experiment",
      "experimentName": "Experiment Name",
      "puzzleType": "Puzzle Type",
      "description": "Description",
      "status": "Status",
      "created": "Created",
      "actions": "Actions",
      "view": "View",
      "delete": "Delete",

      // Inference
      "inferenceTitle": "Run Inference",
      "selectPuzzleType": "Select Puzzle Type",
      "uploadPuzzle": "Upload Puzzle",
      "runInference": "Run Inference",
      "solution": "Solution",
      "confidence": "Confidence",
      "steps": "Steps",
      "solutionNotFound": "No solution found",

      // Puzzle Types
      "sudoku": "Sudoku",
      "maze": "Maze",
      "arc": "ARC",

      // Status
      "pending": "Pending",
      "running": "Running",
      "completed": "Completed",
      "failed": "Failed",

      // Buttons
      "submit": "Submit",
      "cancel": "Cancel",
      "save": "Save",
      "close": "Close",
      "upload": "Upload",

      // Messages
      "loading": "Loading...",
      "error": "Error",
      "success": "Success",
      "noData": "No data available"
    }
  },
  ur: {
    translation: {
      // Navigation (Urdu)
      "home": "گھر",
      "experiments": "تجربات",
      "inference": "حل",
      "about": "کے بارے میں",
      "language": "زبان",

      // Home Page
      "welcome": "HRM میں خوش آمدید",
      "appTitle": "درجہ بندی استدلال ماڈل",
      "appDescription": "سوڈوکو، بھولبلیا، اور ARC پہیلیاں جیسے پیچیدہ استدلال کے کاموں کو حل کرنے کے لیے اعلی درجے کا AI نظام",
      "getStarted": "شروع کریں",
      "learnMore": "مزید جانیں",

      // Features
      "features": "خصوصیات",
      "feature1Title": "سوڈوکو حل کار",
      "feature1Desc": "انتہائی مشکل 9x9 سوڈوکو پہیلیوں کو تقریباً کامل درستگی کے ساتھ حل کریں",
      "feature2Title": "بھولبلیا راستہ",
      "feature2Desc": "بڑے 30x30 بھولبلیا میں بہترین راستے تلاش کریں",
      "feature3Title": "ARC ذہانت",
      "feature3Desc": "تجریدی اور استدلالی کارپس چیلنجز سے نمٹیں",

      // Experiments
      "experimentsTitle": "تجربات",
      "createExperiment": "تجربہ بنائیں",
      "experimentName": "تجربہ کا نام",
      "puzzleType": "پہیلی کی قسم",
      "description": "تفصیل",
      "status": "حالت",
      "created": "بنایا گیا",
      "actions": "اعمال",
      "view": "دیکھیں",
      "delete": "حذف کریں",

      // Inference
      "inferenceTitle": "حل چلائیں",
      "selectPuzzleType": "پہیلی کی قسم منتخب کریں",
      "uploadPuzzle": "پہیلی اپ لوڈ کریں",
      "runInference": "حل چلائیں",
      "solution": "حل",
      "confidence": "اعتماد",
      "steps": "مراحل",
      "solutionNotFound": "کوئی حل نہیں ملا",

      // Puzzle Types
      "sudoku": "سوڈوکو",
      "maze": "بھولبلیا",
      "arc": "اے آر سی",

      // Status
      "pending": "زیر التواء",
      "running": "چل رہا ہے",
      "completed": "مکمل",
      "failed": "ناکام",

      // Buttons
      "submit": "جمع کرائیں",
      "cancel": "منسوخ کریں",
      "save": "محفوظ کریں",
      "close": "بند کریں",
      "upload": "اپ لوڈ کریں",

      // Messages
      "loading": "لوڈ ہو رہا ہے...",
      "error": "خرابی",
      "success": "کامیابی",
      "noData": "کوئی ڈیٹا دستیاب نہیں"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
