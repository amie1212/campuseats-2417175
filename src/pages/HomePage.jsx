import { Link } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
<<<<<<< HEAD
import { useSpecials } from '../hooks/useSpecials.js'
=======
>>>>>>> cfe24ffb8404b13ecb3165d1b52dcbed57267b3c
import { useAuth } from '../hooks/useAuth.js'
import VendorCard from '../components/VendorCard.jsx'
import SpecialBanner from '../components/SpecialBanner.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function HomePage() {
  const { vendors, loading, error, reload } = useVendors()
  const { user } = useAuth()
<<<<<<< HEAD
  const { specials } = useSpecials(vendors)
=======
>>>>>>> cfe24ffb8404b13ecb3165d1b52dcbed57267b3c

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  const displayName = user?.displayName || user?.email || ''
<<<<<<< HEAD
=======

  // Collect today's specials from vendors for personal feature (digit 5)
  const specials = vendors.flatMap((vendor) =>
    (vendor.menu || [])
      .filter((item) => item.special)
      .map((item) => ({
        ...item,
        vendorId: vendor.id,
        vendorName: vendor.name,
      }))
  )
>>>>>>> cfe24ffb8404b13ecb3165d1b52dcbed57267b3c

  return (
    <>
      {specials.length > 0 && (
        <section>
          <h2 className="section-title">
            {user ? `Today's special for ${displayName}` : "Today's special"}
          </h2>
          {user ? (
            <SpecialBanner specials={specials} />
          ) : (
            <div
              className="card"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <p className="muted" style={{ margin: 0 }}>
                Log in to see today&apos;s special
              </p>
              <Link
                to="/login"
                className="btn btn-small"
                style={{ width: 'auto', color: '#fff', textDecoration: 'none' }}
              >
                Log in
              </Link>
            </div>
          )}
        </section>
      )}

      <section>
        <h2 className="section-title">Choose a vendor</h2>
        <div className="vendor-grid">
          {vendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      </section>
    </>
  )
}

export default HomePage
