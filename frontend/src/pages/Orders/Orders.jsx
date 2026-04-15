import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { mockOrders } from '../../data/products'
import './Orders.css'

const statusConfig = {
  Pending:   { label: 'Pending',   class: 'badge--warning' },
  Confirmed: { label: 'Confirmed', class: 'badge--blue'    },
  Completed: { label: 'Completed', class: 'badge--success' }
}

export default function Orders() {
  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="orders container">
        <div className="orders__header">
          <h1 className="orders__title">My Orders 📦</h1>
          <p className="orders__subtitle">{mockOrders.length} orders placed</p>
        </div>

        {mockOrders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">📦</div>
            <h2 className="empty-state__title">No orders yet</h2>
            <p className="empty-state__subtitle">
              Your purchased items will appear here
            </p>
          </div>
        ) : (
          <div className="orders__list">
            {mockOrders.map(order => {
              const status = statusConfig[order.status]
              return (
                <div key={order.id} className="orders__card">
                  <img
                    src={order.image}
                    alt={order.title}
                    className="orders__card-image"
                  />
                  <div className="orders__card-info">
                    <h3 className="orders__card-title">{order.title}</h3>
                    <p className="orders__card-seller">
                      Seller: {order.seller}
                    </p>
                    <p className="orders__card-date">
                      Ordered on {order.date}
                    </p>
                    <p className="orders__card-id">Order ID: {order.id}</p>
                  </div>
                  <div className="orders__card-right">
                    <span className="orders__card-price">
                      ₹{order.price}
                    </span>
                    <span className={`badge ${status.class}`}>
                      {status.label}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}