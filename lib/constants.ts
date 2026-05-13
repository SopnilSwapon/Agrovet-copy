import { QueryClient } from "@tanstack/react-query";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export const QUERY_CLIENT = new QueryClient();
