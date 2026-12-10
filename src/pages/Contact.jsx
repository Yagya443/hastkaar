import Page from '../components/Page.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { brand } from '../content.js'

export default function Contact() {
  const wa = brand.whatsapp && `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent('Hello Hastkaar, I would like to enquire about')}`
  return (
    <Page title="Contact" intro="Write to us, call, or message on WhatsApp. We reply to every enquiry.">
      <section className="wrap split">
        <div className="info">
          <h2 className="h3">Reach us</h2>
          <p>{brand.phone}</p>
          <p>{brand.email}</p>
          <p>{brand.location}</p>
          {wa && <a className="btn" href={wa} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>}
        </div>
        <EnquiryForm />
      </section>
    </Page>
  )
}
