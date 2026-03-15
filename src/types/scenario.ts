// src/types/scenario.ts

// Tipe data yang dikirim User ke AI
export interface ScenarioPayload {
  location: string;
  disasterType: string;
  currentStep: number;
  userChoice?: string;
}

// Tipe data struktur balasan JSON dari AI
export interface AIStoryData {
  story: string;
  choices: {
    id: "A" | "B"; // Kita batasi hanya bisa 'A' atau 'B' biar lebih aman
    text: string;
  }[];
  isGameOver: boolean;
  survivalTip: string;
}

// Tipe data final balasan API (menggabungkan status success dan data AI)
export interface ScenarioAPIResponse {
  success: boolean;
  data: AIStoryData;
  message?: string;
}
