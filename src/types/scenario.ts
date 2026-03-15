// src/types/scenario.ts

// Tipe data yang dikirim User ke AI
export interface ScenarioPayload {
  location: string;
  disasterType: string;
  currentStep: number;
  userChoice?: string;
  previousStoryContext?: string;
}

// Tipe data struktur balasan JSON dari AI
export interface AIStoryData {
  story: string;
  choices: {
    id: "A" | "B";
    text: string;
  }[];
  isGameOver: boolean;
  survived?: boolean;
  survivalTip: string;
  imagePrompt?: string; // Prompt for generating comic-style image
}

// Tipe data final balasan API (menggabungkan status success dan data AI)
export interface ScenarioAPIResponse {
  success: boolean;
  data: AIStoryData;
  message?: string;
}
