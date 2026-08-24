import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { gameApi, apiKey } from "../../constant/gameconst";

export const gamesApi = createApi({
  reducerPath: "gamesApi",
  baseQuery: fetchBaseQuery({ baseUrl: gameApi }),
  endpoints: (builder) => ({
    getGames: builder.query({
      query: ({ search, genres, platforms, ordering, page = 1 }) => ({
        url: "/games",
        params: {
          key: apiKey,
          search: search || undefined,
          genres: genres || undefined,
          platforms: platforms || undefined,
          ordering: ordering || undefined,
          page,
          page_size: 20,
        },
      }),

      serializeQueryArgs: ({ queryArgs }) => {
        // eslint-disable-next-line
        const { page, ...rest } = queryArgs;
        return rest;
      },
      merge: (currentCache, newItems, { arg }) => {
        if (arg.page === 1) {
          return newItems;
        }
        currentCache.results.push(...newItems.results);
        currentCache.next = newItems.next;
      },
      forceRefetch: ({ currentArg, previousArg }) => {
        return (
          currentArg?.page !== previousArg?.page ||
          currentArg?.search !== previousArg?.search ||
          currentArg?.genres !== previousArg?.genres ||
          currentArg?.platforms !== previousArg?.platforms ||
          currentArg?.ordering !== previousArg?.ordering
        );
      },
    }),

    getGameDetails: builder.query({
      query: (id) => ({ url: `/games/${id}`, params: { key: apiKey } }),
    }),

    getGenres: builder.query({
      query: () => ({ url: "/genres", params: { key: apiKey } }),
    }),

    getPlatforms: builder.query({
      query: () => ({ url: "/platforms", params: { key: apiKey } }),
    }),
  }),
});

export const {
  useGetGamesQuery,
  useGetGameDetailsQuery,
  useGetGenresQuery,
  useGetPlatformsQuery,
} = gamesApi;
