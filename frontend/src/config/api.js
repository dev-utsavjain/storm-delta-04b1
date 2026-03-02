const API_BASE_URL = '';

export const API_ENDPOINTS = {
  GET_TASKS: () => `${API_BASE_URL}/api/tasks`,
  POST_TASKS: () => `${API_BASE_URL}/api/tasks`,
  GET_TASKS_ID: (id) => `${API_BASE_URL}/api/tasks/${id}`,
  PUT_TASKS_ID: (id) => `${API_BASE_URL}/api/tasks/${id}`,
  DELETE_TASKS_ID: (id) => `${API_BASE_URL}/api/tasks/${id}`,
  PATCH_TASKS_ID_TOGGLE: (id) => `${API_BASE_URL}/api/tasks/${id}/toggle`,
  PUT_TASKS_BULK_UPDATE: () => `${API_BASE_URL}/api/tasks/bulk-update`,
  DELETE_TASKS_CLEAR_COMPLETED: () => `${API_BASE_URL}/api/tasks/clear-completed`
};