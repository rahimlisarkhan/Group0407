export type ApiResponse<T> =
  | { result: true; status: number; data: T }
  | { result: false; status: number; data: unknown };

export const successHandler = <T>(status: number, data: T): ApiResponse<T> => ({
  result: true,
  status,
  data,
});

export const errorHandler = <T>(status: number, err: unknown): ApiResponse<T> => ({
  result: false,
  status,
  data: err,
});

// Sadə GET sorğusu: heç vaxt throw etmir, həmişə ApiResponse qaytarır
export async function getRequest<T>(url: string): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      return errorHandler<T>(response.status, response.statusText);
    }

    const data: T = await response.json();
    return successHandler<T>(response.status, data);
  } catch (err) {
    // Şəbəkə xətası (internet yoxdur, server cavab vermir və s.)
    return errorHandler<T>(0, err);
  }
}
