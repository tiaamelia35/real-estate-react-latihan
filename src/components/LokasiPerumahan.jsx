

function LokasiPerumahan({ data }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={data.image}
        className="card-img-top"
        alt={data.name}
        style={{ height: '220px', objectFit: 'cover' }}
      />

      <div className="card-body">
        <span className="badge bg-success mb-2">{data.status}</span>
        <h5 className="card-title fw-bold">{data.name}</h5>
        <p className="text-muted">
          <i className="bi bi-geo-alt me-2"></i>
          {data.location}
        </p>

        <h5 className="text-primary fw-bold">
          Rp {data.price.toLocaleString('id-ID')}
        </h5>

        <div className="d-flex justify-content-between text-muted mt-3">
          <span><i className="bi bi-door-closed me-1"></i>{data.bedrooms} Kamar</span>
          <span><i className="bi bi-droplet me-1"></i>{data.bathrooms} Kamar Mandi</span>
          <span><i className="bi bi-aspect-ratio me-1"></i>{data.area} m²</span>
        </div>

        <div className="mt-3">
          <i className="bi bi-star-fill text-warning me-1"></i>
          {data.rating}
        </div>
      </div>
    </div>
  )
}

export default LokasiPerumahan
