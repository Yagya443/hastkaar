import Page from '../components/Page.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'

export default function CustomOrders() {
  return (
    <Page title="Custom and bulk orders" intro="Boutiques, designers and families can order pieces made to their own specification.">
      <section className="wrap split">
        <div className="info">
          <h2 className="h3">What we can make</h2>
          <p>Your choice of colour, stripe, border and size on our looms. Bulk orders can be woven in matched lots.</p>
          <h2 className="h3">Before you enquire</h2>
          <p>Minimum quantities and delivery time will be confirmed with every quote. TODO: add Bharat's real minimums and lead times here.</p>
        </div>
        <EnquiryForm defaultType="Custom design" />
      </section>
    </Page>
  )
}
