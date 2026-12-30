import type { Project } from "../types/project";
import { apiRequest } from "./api";

export const getProjects = async (): Promise<Project[]> => {
  return apiRequest<Project[]>("/projects");
};