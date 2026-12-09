// Waitlist service — sends signups to the Mailchimp audience "globalnf".
// These identifiers come from Mailchimp's public embedded form, so they are safe to ship in the bundle.
//
// A plain cross-origin POST cannot read Mailchimp's answer, so rejected signups (fake or invalid
// e-mail, for example) would look like successes. Mailchimp's JSONP endpoint returns the result.

const MAILCHIMP_ENDPOINT = 'https://app.us19.list-manage.com/subscribe/post-json'
const MAILCHIMP_USER_ID = 'e04c1f704a7853842b55d28d2'
const MAILCHIMP_AUDIENCE_ID = '6789600aa2'
const MAILCHIMP_FORM_ID = '00bdb7e7f0'
const REQUEST_TIMEOUT_MS = 10_000

export type WaitlistPayload = {
  firstName: string
  lastName: string
  email: string
  country: string
  nurseStatus: string
}

type MailchimpResponse = { result: 'success' | 'error'; msg: string }

export class WaitlistError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'WaitlistError'
  }
}

let callbackCounter = 0

const requestJsonp = (url: string, callbackName: string): Promise<MailchimpResponse> =>
  new Promise((resolve, reject) => {
    const script = document.createElement('script')
    const globals = window as unknown as Record<string, unknown>

    const cleanup = () => {
      window.clearTimeout(timer)
      delete globals[callbackName]
      script.remove()
    }

    const timer = window.setTimeout(() => {
      cleanup()
      reject(new WaitlistError('Request timed out'))
    }, REQUEST_TIMEOUT_MS)

    globals[callbackName] = (response: MailchimpResponse) => {
      cleanup()
      resolve(response)
    }
    script.onerror = () => {
      cleanup()
      reject(new WaitlistError('Request failed'))
    }
    script.src = url
    document.body.appendChild(script)
  })

export const submitWaitlist = async (payload: WaitlistPayload): Promise<void> => {
  callbackCounter += 1
  const callbackName = `__waitlistCallback${callbackCounter}`

  const params = new URLSearchParams({
    u: MAILCHIMP_USER_ID,
    id: MAILCHIMP_AUDIENCE_ID,
    f_id: MAILCHIMP_FORM_ID,
    EMAIL: payload.email,
    FNAME: payload.firstName,
    LNAME: payload.lastName,
    COUNTRY: payload.country,
    NSTATUS: payload.nurseStatus,
    c: callbackName,
  })

  const response = await requestJsonp(`${MAILCHIMP_ENDPOINT}?${params.toString()}`, callbackName)

  // Someone who is already on the list should still see the confirmation.
  if (response.result === 'error' && !/already subscribed/i.test(response.msg)) {
    throw new WaitlistError(response.msg)
  }
}
