import { ROUTES } from '@slate/shared/api/routes';
import type {
  GenerateClassroomRequest,
  GenerateClassroomResponse,
  GenerationJobStatus,
} from '@slate/shared/api/contracts';
import { apiFetch } from '@/lib/api/client';

export const submitGenerateClassroom = (req: GenerateClassroomRequest) =>
  apiFetch<GenerateClassroomResponse>(ROUTES.generateClassroom, {
    method: 'POST',
    json: req,
  });

export const fetchJobStatus = (jobId: string) =>
  apiFetch<GenerationJobStatus>(ROUTES.generateClassroomJob(jobId));
