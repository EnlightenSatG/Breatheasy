export interface UserProfile {
  userId: string;
  name: string;
  age: number;
  location: string;
  medicalHistory: string;
  currentCondition: 'stable' | 'mild' | 'moderate' | 'severe';
  medicines: string;
  treatmentHistory: string;
  familyHistory: boolean;
  triggers: string[];
}

export interface AQIData {
  aqi: number;
  city: string;
  pm25: number;
  pm10: number;
  timestamp: string;
  level: 'Good' | 'Fair' | 'Poor' | 'Very Poor' | 'Extremely Poor';
}

export interface RiskAssessment {
  score: number; // 0-100
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  recommendations: string[];
  factors: {
    label: string;
    value: number; // contribution to risk
  }[];
}
