import axios from "axios";
import qs from "qs";

export const api = axios.create({
  baseURL: "/api",
  timeout: 10_000,
  paramsSerializer: {
    serialize: (params) =>
      qs.stringify(params, {
        arrayFormat: "brackets",
        skipNulls: true,
      }),
  },
});
