import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { PaginatedResponse } from '@trek-types/payloadApiResponse';
import { ExploreWithDestination } from 'src/pages/ExploreArea/ExploreAreaApp';

export const payloadApi = createApi({
  reducerPath: 'payloadApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000/api/' }),
  endpoints: (builder) => ({
    getExplore: builder.query<PaginatedResponse<ExploreWithDestination>, string>({
      query: (queryString) => `explore/${queryString}`,
    }),
  }),
});

export const { useGetExploreQuery } = payloadApi;
