// Fail closed: missing, test, staging and production environments use normal limits.
export function codeRequestLimit(email: string, env: NodeJS.ProcessEnv = process.env): number {
  if (env.NODE_ENV !== "development" || env.CANVAS_DEV_CODE_LIMIT_ENABLED !== "true") return 3;
  const accounts = (env.CANVAS_DEV_CODE_TEST_EMAILS ?? "")
    .split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
  return accounts.includes(email.trim().toLowerCase()) ? 20 : 3;
}

export function recoveryRequestPolicy(email: string, env: NodeJS.ProcessEnv = process.env) {
  const accountLimit = codeRequestLimit(email, env);
  const developmentTest = accountLimit > 3;
  return {
    accountLimit,
    ipLimit: developmentTest ? 40 : 5,
    // Keep controlled test traffic from consuming the ordinary recovery IP budget.
    ipBucket: developmentTest ? "recovery-dev-test" : "recovery",
  };
}
