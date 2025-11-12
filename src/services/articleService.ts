import type { Article } from "../types/article";
import axios from "axios";

interface ArticlesHttpResponse {
  hits: Article[];
  nbPages: number;
}

export const fetchArticles = async (
  topic: string,
  page: number
): Promise<ArticlesHttpResponse> => {
  const response = await axios.get<ArticlesHttpResponse>(
    "https://hn.algolia.com/api/v1/search",
    {
      params: {
        query: topic,
        page,
      },
    }
  );

  return response.data;
};
