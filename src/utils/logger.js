import { env } from "../config/env";

export const logger = {
  debug: (...args) => { if (env.isDev) console.debug(...args); },
  info: (...args) => { if (env.isDev) console.info(...args); },
  warn: (...args) => console.warn(...args),
  error: (...args) => console.error(...args),
};
