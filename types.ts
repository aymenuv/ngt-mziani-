
export enum EducationLevel {
  CEM = 'التعليم المتوسط (CEM)',
  LYCEE = 'التعليم الثانوي (Lycée)',
  UNIVERSITY = 'التعليم الجامعي'
}

export enum LyceeYear {
  Y1 = 'السنة الأولى ثانوي',
  Y2 = 'السنة الثانية ثانوي',
  Y3 = 'السنة الثالثة ثانوي (بكالوريا)'
}

export enum LyceeStream {
  // 1st Year
  CC_SCIENCES = 'جذع مشترك علوم وتكنولوجيا',
  CC_ARTS = 'جذع مشترك آداب',
  // 2nd & 3rd Year
  SCIENCES = 'علوم تجريبية',
  MATHS = 'رياضيات',
  TECH_MATH = 'تقني رياضي',
  GESTION = 'تسيير واقتصاد',
  PHILO = 'آداب وفلسفة',
  LANGUES = 'لغات أجنبية'
}

export interface Subject {
  id: string;
  name: string;
  coefficient: number;
  assessment?: number; // التقويم المستمر
  test?: number;       // الفرض
  exam?: number;       // الاختبار
  grade?: number;      // المعدل المادي النهائي
}

export interface ExamCountdown {
  name: string;
  date: string;
  color: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface PDFResource {
  id: string;
  title: string;
  category: string;
  url: string;
  size: string;
}
