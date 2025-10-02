import { ENV } from "../config/env";
import { mockApi } from "../mocks/mockApi";
import { httpApi } from "../services/httpApi";
export const api = ENV.MOCK ? mockApi : httpApi;
