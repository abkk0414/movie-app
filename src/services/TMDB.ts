import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { API_KEY, TMDB_API_BASE_URL } from "@/utils/config";

export const tmdbApi = createApi({
  reducerPath: "tmdbApi",
  baseQuery: fetchBaseQuery({ baseUrl: TMDB_API_BASE_URL }),

  endpoints: (builder) => ({
    getShows: builder.query({
      query: ({
        category,
        type,
        searchQuery,
        page,
        showSimilarShows,
        id,
        language,
        withCast,
      }: {
        category: string | undefined;
        type?: string;
        page?: number;
        searchQuery?: string;
        showSimilarShows?: boolean;
        id?: number;
        language?: string;
        withCast?: number | number[];
      }) => {
        if (searchQuery) {
          return `search/${category}?api_key=${API_KEY}&query=${searchQuery}&page=${page}`;
        }

        if (showSimilarShows) {
          return `${category}/${id}/similar?api_key=${API_KEY}`;
        }

        if (language || withCast) {
          const parts = [
            `api_key=${API_KEY}`,
            `sort_by=popularity.desc`,
            `page=${page ?? 1}`,
          ];
          if (language) parts.push(`with_original_language=${language}`);
          if (withCast) {
            const castValue = Array.isArray(withCast)
              ? withCast.join("%7C")
              : String(withCast);
            parts.push(`with_cast=${castValue}`);
          }
          return `discover/${category}?${parts.join("&")}`;
        }

        return `${category}/${type}?api_key=${API_KEY}&page=${page}`;
      },
    }),

    getShow: builder.query({
      query: ({ category, id }: { category: string; id: number }) =>
        `${category}/${id}?append_to_response=videos,credits&api_key=${API_KEY}`,
    }),

    getWatchProviders: builder.query({
      query: ({ category, id }: { category: string; id: number }) =>
        `${category}/${id}/watch/providers?api_key=${API_KEY}`,
    }),
  }),
});

export const {
  useGetShowsQuery,
  useGetShowQuery,
  useGetWatchProvidersQuery,
} = tmdbApi;
