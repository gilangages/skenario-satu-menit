import { axiosClient } from "../axiosClient";
import { BMKGEarthquake } from "../../types/bmkg";

export const fetchLatestEarthquake = async (): Promise<BMKGEarthquake> => {
  const response = await axiosClient.get("/bmkg");
  return response.data.data;
};
