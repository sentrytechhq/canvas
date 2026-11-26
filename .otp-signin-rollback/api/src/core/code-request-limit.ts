export function codeRequestLimit(_email: string, _env: NodeJS.ProcessEnv = process.env): number { return 3; }
export function recoveryRequestPolicy(_email: string, _env: NodeJS.ProcessEnv = process.env) { return { accountLimit: 3, ipLimit: 5, ipBucket: "recovery" }; }
