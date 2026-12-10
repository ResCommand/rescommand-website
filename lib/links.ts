import { SITE } from './constants'

/** Where the marketing site hands a visitor to the app. */
export const APP_URL = SITE.appUrl
export const LOGIN_URL = `${APP_URL}/login`

export type PlanKey = 'core' | 'operator'

/** App sign-up, with the chosen plan carried over when there is one. */
export function signupUrl(plan?: PlanKey): string {
  return plan ? `${APP_URL}/signup?plan=${plan}` : `${APP_URL}/signup`
}
