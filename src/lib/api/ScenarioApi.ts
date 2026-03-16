import { AxiosPromise } from "axios";
import { ScenarioAPIResponse, ScenarioPayload } from "../../types/scenario";
import { axiosClient } from "../axiosClient";

export const generateScenario = async ({
  location,
  disasterType,
  currentStep,
  userChoice,
  previousStoryContext,
}: ScenarioPayload): Promise<AxiosPromise<ScenarioAPIResponse>> => {
  return await axiosClient.post("/scenario", {
    location,
    disasterType,
    currentStep,
    userChoice,
    previousStoryContext,
  });
};
