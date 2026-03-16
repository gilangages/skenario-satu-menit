// src/types/bmkg.ts

export interface BMKGEarthquake {
  Tanggal: string;
  Jam: string;
  DateTime: string;
  Coordinates: string;
  Lintang: string;
  Bujur: string;
  Magnitude: string;
  Kedalaman: string;
  Wilayah: string;
  Potensi: string;
  Dirasakan: string;
  Shakemap: string;
}

export interface BMKGResponse {
  Infogempa: {
    gempa: BMKGEarthquake;
  };
}
