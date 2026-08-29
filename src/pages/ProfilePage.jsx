function ProfilePage({ data, update, error }) {
    return (
        <div className="form-page">
            <p className="step-label">Step 1</p>
            <h2>Your Profile</h2>
            <p className="page-intro">
                Enter the login information for your account. You will be able to create
                additional users after registering.
            </p>
            <div className="row g-4 text-start">
                <div className="col-md-6">
                    <label className="form-label">
                        First Name<span>*</span>
                    </label>
                    <input
                        className="form-control"
                        value={data.firstName}
                        onChange={(event) => update("firstName", event.target.value)}
                        autoFocus
                    />
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        Last Name<span>*</span>
                    </label>
                    <input
                        className="form-control"
                        placeholder="Input Your Last Name"
                        value={data.lastName}
                        onChange={(event) => update("lastName", event.target.value)}
                    />
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        Email<span>*</span>
                    </label>
                    <input
                        className="form-control"
                        type="email"
                        placeholder="Input Your Email"
                        value={data.email}
                        onChange={(event) => update("email", event.target.value)}
                    />
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        Phone Number<span>*</span>
                    </label>
                    <input
                        className="form-control"
                        type="tel"
                        placeholder="Input Your Phone Number"
                        value={data.phone}
                        onChange={(event) => update("phone", event.target.value)}
                    />
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        Password<span>*</span>
                    </label>
                    <input
                        className="form-control"
                        type="password"
                        placeholder="Create Password"
                        value={data.password}
                        onChange={(event) => update("password", event.target.value)}
                    />
                </div>
                <div className="col-md-6">
                    <label className="form-label">
                        Confirm Password<span>*</span>
                    </label>
                    <input
                        className="form-control"
                        type="password"
                        placeholder="Confirm Your Password"
                        value={data.confirmPassword}
                        onChange={(event) => update("confirmPassword", event.target.value)}
                    />
                </div>
            </div>
            {error && <p className="text-danger text-start mt-3 mb-0">{error}</p>}
        </div>
    );
}

export default ProfilePage;
