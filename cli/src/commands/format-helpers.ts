import chalk from 'chalk';

const STATUS_COLORS: Record<string, (s: string) => string> = {
  DRAFT: chalk.yellow,
  VOID: chalk.red,
  VOIDED: chalk.red,
  FAILED: chalk.red,
  DELETED: chalk.red,
};

export function formatStatus(status?: string): string {
  const s = status || 'UNKNOWN';
  return (STATUS_COLORS[s] ?? chalk.green)(s);
}
