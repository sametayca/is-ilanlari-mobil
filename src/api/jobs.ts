import { getJson } from './client';
import type { JobDetail, JobPage } from './types';

const PAGE_SIZE = 20;

export type JobFilters = {
  search: string;
  /** null: bütün şehirler */
  city: string | null;
};

export function fetchJobs({ search, city }: JobFilters, page: number, signal?: AbortSignal) {
  const params = [`page=${page}`, `pageSize=${PAGE_SIZE}`];
  if (search) params.push(`search=${encodeURIComponent(search)}`);
  if (city) params.push(`city=${encodeURIComponent(city)}`);
  return getJson<JobPage>(`/api/jobs?${params.join('&')}`, signal);
}

export function fetchJob(id: number, signal?: AbortSignal) {
  return getJson<JobDetail>(`/api/jobs/${id}`, signal);
}

export function fetchCities(signal?: AbortSignal) {
  return getJson<string[]>('/api/cities', signal);
}
