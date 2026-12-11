export interface PasswordCheckResult {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  isAcceptable: boolean;
  checks: {
    minLength: boolean;
    hasLower: boolean;
    hasUpper: boolean;
    hasNumber: boolean;
    hasSymbol: boolean;
  };
}

export function evaluatePasswordStrength(password: string): PasswordCheckResult {
  const checks = {
    minLength: password.length >= 8,
    hasLower: /[a-z]/.test(password),
    hasUpper: /[A-Z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSymbol: /[^A-Za-z0-9]/.test(password),
  };

  const varietyCount = [checks.hasLower, checks.hasUpper, checks.hasNumber, checks.hasSymbol].filter(
    Boolean,
  ).length;

  let score: 0 | 1 | 2 | 3 | 4 = 0;
  if (password.length > 0) {
    if (!checks.minLength) {
      score = 1;
    } else if (varietyCount <= 1) {
      score = 2;
    } else if (varietyCount === 2) {
      score = 3;
    } else {
      score = 4;
    }
  }

  const label =
    score === 0
      ? 'Enter a password'
      : score === 1
        ? 'Needs at least 8 characters'
        : score === 2
          ? 'Fair — add numbers or mixed case'
          : score === 3
            ? 'Good'
            : 'Strong';

  return {
    score,
    label,
    isAcceptable: checks.minLength && varietyCount >= 2,
    checks,
  };
}
