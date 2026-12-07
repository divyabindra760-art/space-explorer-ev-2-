/**
 * Centralized Environment Configuration
 * Reads Vite public environment variables (`import.meta.env.VITE_*`)
 * with safe fallback defaults so the app runs cleanly without a .env file.
 *
 * Security note: Never store private API secrets in VITE_* variables, as Vite
 * statically embeds them into the browser bundle.
 */

const metaEnv = import.meta.env || {};

export const ENV = {
  APP_NAME: metaEnv.VITE_APP_NAME || 'Space Explorer',
  ISS_API_URL: metaEnv.VITE_ISS_API_URL || 'https://api.wheretheiss.at/v1/satellites/25544',
  NASA_APOD_URL: metaEnv.VITE_NASA_APOD_URL || 'https://api.nasa.gov/planetary/apod',
  NASA_API_KEY: metaEnv.VITE_NASA_API_KEY || 'DEMO_KEY',
  IS_DEV: Boolean(metaEnv.DEV),
  IS_PROD: Boolean(metaEnv.PROD),
};
