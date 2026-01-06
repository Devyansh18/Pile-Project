
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://3.7.81.243/projects/plie-api/public/api/',
  }),
  endpoints: () => ({}),
});
