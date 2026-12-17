/**
 * Shared submit handler for the Admission, Franchise and Contact forms.
 *
 * Right now it validates, resets the form and shows a thank-you toast.
 * To capture leads, set FORM_ENDPOINT (e.g. your PHP mail handler, a Vercel
 * serverless function, Formspree, HubSpot forms API) — the form fields are
 * posted as FormData.
 */
const FORM_ENDPOINT = '' // e.g. 'https://branwaltonschools.com/api/submit.php'

export const toast = (msg) => window.dispatchEvent(new CustomEvent('bw:toast', { detail: msg }))

export async function demoSubmit(e) {
  e.preventDefault()
  const form = e.currentTarget
  if (!form.checkValidity()) { form.reportValidity(); return }
  if (FORM_ENDPOINT) {
    const data = new FormData(form)
    data.append('form_page', window.location.pathname)
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data })
      if (!res.ok) throw new Error(res.statusText)
    } catch {
      toast('Sorry, something went wrong. Please call us on 040 48598699.')
      return
    }
  }
  form.reset()
  toast()
}
