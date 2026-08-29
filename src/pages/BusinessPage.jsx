function BusinessPage({ data, update, error }) {
    return (
        <div className="form-page">
            <p className="step-label">Step 2</p>
            <h2>Business Information</h2>
            <p className="page-intro">
                Please, enter information about your company.
            </p>

            <h3 className="h5 text-primary mt-4">General Information</h3>
            <div className="row g-4 text-start">
                <div className="col-md-6">
                    <label className="form-label">
                        Brand Name<span>*</span>
                    </label>
                    <input
                        className="form-control"
                        placeholder="Input Your Brand Name"
                        value={data.brandName}
                        onChange={(event) => update("brandName", event.target.value)}
                        autoFocus
                    />
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        Brand Type<span>*</span>
                    </label>
                    <select
                        className="form-select"
                        value={data.brandType}
                        onChange={(event) => update("brandType", event.target.value)}
                    >
                        <option value="">Select Type of Your Brand</option>
                        <option>Personal Brand</option>
                        <option>Company</option>
                        <option>Non-profit</option>
                    </select>
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        Street Address<span>*</span>
                    </label>
                    <input
                        className="form-control"
                        placeholder="Input Your Street Address"
                        value={data.streetAddress}
                        onChange={(event) => update("streetAddress", event.target.value)}
                    />
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        City<span>*</span>
                    </label>
                    <input
                        className="form-control"
                        placeholder="Input City"
                        value={data.city}
                        onChange={(event) => update("city", event.target.value)}
                    />
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        Zip Code<span>*</span>
                    </label>
                    <input
                        className="form-control"
                        placeholder="Input Zip Code"
                        value={data.zipCode}
                        onChange={(event) => update("zipCode", event.target.value)}
                    />
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        Tax ID Number<span>*</span>
                    </label>
                    <input
                        className="form-control"
                        placeholder="Input Tax ID Number"
                        value={data.taxIdNumber}
                        onChange={(event) => update("taxIdNumber", event.target.value)}
                    />
                </div>
            </div>

            <DocumentSection
                title="Documents"
                rows={[
                    ["Electronically sign the agreement(s)", true],
                    [
                        "Non adult beverage Kroger market supplier waiver and release",
                        false,
                    ],
                ]}
            />
            <DocumentSection
                title="COI PDF Upload"
                rows={[["Electronically sign the agreement(s)", true]]}
            />
            <label className="form-label text-start mt-2">
                Upload COI PDF
                <input
                    className="form-control"
                    type="file"
                    accept="application/pdf"
                    onChange={(event) =>
                        update("coiFile", event.target.files[0]?.name || "")
                    }
                />
            </label>
            {error && <p className="text-danger text-start mt-3 mb-0">{error}</p>}
        </div>
    );
}

function DocumentSection({ title, rows }) {
    return (
        <section className="text-start mt-5">
            <h3 className="h5 text-primary">{title}</h3>
            <p className="text-secondary">
                Once the following documents are signed, you'll be ready to get started.
            </p>
            {rows.map(([label, complete]) => (
                <div className="d-flex align-items-center gap-2 mb-3" key={label}>
                    <div className="form-control d-flex justify-content-between align-items-center">
                        <span>{label}</span>
                        <strong className={complete ? "text-success" : "text-danger"}>
                            {complete ? "✓" : "×"}
                        </strong>
                    </div>
                    <button
                        className="btn btn-primary"
                        type="button"
                        aria-label={`Open ${label}`}
                    >
                        ›
                    </button>
                </div>
            ))}
        </section>
    );
}

export default BusinessPage;
