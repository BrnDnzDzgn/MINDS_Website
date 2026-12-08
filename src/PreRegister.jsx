import { useState } from 'react'

const FORM_URL = 'https://nc.uni-bremen.de/index.php/apps/forms/s/QiBsjsAAc3xQJGEfa27JeQLc'
const CONTACT_EMAILS = ['meister@uni-bremen.de', 'mwhite@uni-bremen.de']

const EXCLUSIONS = [
  'I am under 18 years of age.',
  'I have been diagnosed with a heart or cardiovascular condition, including circulatory disorders.',
  'I have been diagnosed with high blood pressure (hypertension).',
  'I have a history of epilepsy or seizures.',
  'I experience panic attacks.',
  'I am pregnant.',
  'I regularly use illegal or recreational drugs.',
  'I am a heavy smoker or regularly consume large amounts of alcohol.',
  'I am currently taking medication for ADHD or depression.',
]

export default function PreRegister() {
  const [notEligible, setNotEligible] = useState(false)

  function continueToForm() {
    window.open(FORM_URL, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-brand-50 to-white text-slate-800 antialiased">
      <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-16">
        <a
          href="#"
          className="text-sm font-medium text-brand-600 underline-offset-4 hover:text-brand-700 hover:underline"
        >
          ← Back to the study page
        </a>

        <h1 className="mt-6 text-3xl font-bold text-brand-900 sm:text-4xl">Pre-register</h1>
        <p className="mt-4 text-slate-600">
          First please check that you can take part in the experiment. Read the list below.
          Your answer is not stored or sent anywhere.
        </p>

        {/* The list of exclusion criteria */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="font-semibold text-brand-900">Does any of the following apply to you?</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            {EXCLUSIONS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {/* The two answers */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={continueToForm}
            className="cursor-pointer rounded-xl bg-brand-600 px-5 py-4 text-left font-medium text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-100"
          >
            None of these apply to me
            <span className="mt-1 block text-sm font-normal text-brand-100">
              I am eligible. Continue to pre-registration →
            </span>
          </button>
          <button
            type="button"
            onClick={() => setNotEligible(true)}
            className="cursor-pointer rounded-xl border border-slate-300 bg-white px-5 py-4 text-left font-medium text-brand-900 transition hover:border-brand-600 hover:bg-brand-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-100"
          >
            At least one of these applies to me
            <span className="mt-1 block text-sm font-normal text-slate-500">
              I am not able to take part.
            </span>
          </button>
        </div>

        {/* Shown after "At least one of these applies to me" */}
        {notEligible && (
          <div role="status" className="mt-6 rounded-2xl bg-brand-50 p-6 text-slate-700">
            <p className="font-semibold text-brand-900">Thank you for your interest!</p>
            <p className="mt-2">
              For your own safety, unfortunately you cannot take part in this study. If you are
              unsure whether a point applies to you, write to us at{' '}
              {CONTACT_EMAILS.map((email, i) => (
                <span key={email}>
                  {i > 0 && ' or '}
                  <a
                    href={`mailto:${email}`}
                    className="font-medium text-brand-600 underline underline-offset-4 hover:text-brand-700"
                  >
                    {email}
                  </a>
                </span>
              ))}
              .
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
