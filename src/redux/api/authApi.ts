import { baseApi } from './baseApi';

export const authApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    login: builder.mutation<
      { token: string },
      { email: string; password: string }
    >({
      query: ({ email, password }) => {
        const formData = new FormData();
        formData.append('email', email);
        formData.append('password', password);

        return {
          url: '/login',
          method: 'POST',
          body: formData,
        };
      },
    }),
  }),
});

export const { useLoginMutation } = authApi;
