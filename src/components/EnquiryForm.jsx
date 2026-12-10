import { useState } from 'react'
import { brand, orderTypes } from '../content.js'

export default function EnquiryForm({ defaultType = orderTypes[0] }) {
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    if (!brand.formEndpoint) {
      const body = `Name: ${data.name}\nContact: ${data.contact}\nType: ${data.type}\nQuantity: ${data.quantity}\n\n${data.message}`
      window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent('Enquiry from website')}&body=${encodeURIComponent(body)}`
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(brand.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(res.ok ? 'sent' : 'error')
      if (res.ok) e.currentTarget.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Phone or email<input name="contact" required /></label>
      <label>What do you need?
        <select name="type" defaultValue={defaultType}>{orderTypes.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      <label>Quantity (approximate)<input name="quantity" inputMode="numeric" /></label>
      <label className="full">Tell us about it
        <textarea name="message" rows="5" required placeholder="Colours, sizes, the date you need it by" />
      </label>
      <button className="btn solid" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send enquiry'}</button>
      <p className="status" role="status" aria-live="polite">
        {status === 'sent' && 'Thank you. Your enquiry has been sent and we will reply soon.'}
        {status === 'error' && 'The enquiry did not send. Please try again or contact us by phone.'}
      </p>
    </form>
  )
}
