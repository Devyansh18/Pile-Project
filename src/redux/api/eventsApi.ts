import { baseApi } from './baseApi';

export const eventsApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getEvents: builder.query<any[], void>({
      query: () => ({
        url: '/events-listing',
        method: 'POST',
      }),
    }),
  }),
});

export const { useGetEventsQuery } = eventsApi;
