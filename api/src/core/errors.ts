export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}
export function requireCondition(
  value: unknown,
  code: string,
  message: string,
): asserts value {
  if (!value)
    throw new ApiError(
      code === "ROLE_DENIED"
        ? 403
        : [
              "STATE_CONFLICT",
              "DEADLINE_EXPIRED",
              "STOCK_SHORT",
              "QUOTE_CHANGED",
              "ACCOUNT_CONFLICT",
            ].includes(code)
          ? 409
          : 422,
      code,
      message,
    );
}
