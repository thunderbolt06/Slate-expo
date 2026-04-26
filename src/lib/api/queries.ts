import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ROUTES } from '@slate/shared/api/routes';
import type {
  CatalogResponse,
  CertificatesResponse,
  CoursesListResponse,
  LeaderboardResponse,
  NotificationsResponse,
  UserCreditsCheckResponse,
  UserPlan,
  HealthResponse,
} from '@slate/shared/api/contracts';
import { apiFetch } from './client';

export const QK = {
  health: ['health'] as const,
  userPlan: ['user', 'plan'] as const,
  credits: (kind: string) => ['user', 'credits', kind] as const,
  courses: ['courses'] as const,
  catalog: (q?: string) => ['catalog', q ?? ''] as const,
  leaderboard: ['leaderboard'] as const,
  notifications: ['notifications'] as const,
  certificates: ['certificates'] as const,
};

export const useHealth = () =>
  useQuery({
    queryKey: QK.health,
    queryFn: () => apiFetch<HealthResponse>(ROUTES.health, { anonymous: true }),
    staleTime: 60_000,
  });

export const useUserPlan = () =>
  useQuery({
    queryKey: QK.userPlan,
    queryFn: () => apiFetch<UserPlan>(ROUTES.userPlan),
  });

export const useCourses = () =>
  useQuery({
    queryKey: QK.courses,
    queryFn: () => apiFetch<CoursesListResponse>(ROUTES.courses),
  });

export const useCatalog = (q?: string) =>
  useQuery({
    queryKey: QK.catalog(q),
    queryFn: () =>
      apiFetch<CatalogResponse>(`${ROUTES.catalog}${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  });

export const useLeaderboard = () =>
  useQuery({
    queryKey: QK.leaderboard,
    queryFn: () => apiFetch<LeaderboardResponse>(ROUTES.leaderboard),
  });

export const useNotifications = () =>
  useQuery({
    queryKey: QK.notifications,
    queryFn: () => apiFetch<NotificationsResponse>(ROUTES.notifications),
  });

export const useCertificates = () =>
  useQuery({
    queryKey: QK.certificates,
    queryFn: () => apiFetch<CertificatesResponse>(ROUTES.certificates),
  });

export const useCheckCredits = () =>
  useMutation({
    mutationFn: (kind: string) =>
      apiFetch<UserCreditsCheckResponse>(ROUTES.userCreditsCheck, {
        method: 'POST',
        json: { kind },
      }),
  });

export const useMarkNotificationRead = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      apiFetch<{ success: true }>(ROUTES.notificationById(id), {
        method: 'PATCH',
        json: { readAt: new Date().toISOString() },
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: QK.notifications }),
  });
};
