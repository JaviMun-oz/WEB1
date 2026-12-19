import "server-only";
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}
export function invalid(message: string): never {
  throw new ApiError(400, "INVALID_PARAMETER", message);
}
export function parameters(request: Request) {
  const params = new URL(request.url).searchParams;
  for (const key of params.keys())
    if (params.getAll(key).length > 1) invalid("Repeated parameter: " + key);
  return params;
}
export function failure(error: unknown) {
  const { status, code, message } =
    error instanceof ApiError
      ? error
      : new ApiError(500, "INTERNAL_ERROR", "An unexpected error occurred.");
  return Response.json(
    { error: { code, message } },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}
