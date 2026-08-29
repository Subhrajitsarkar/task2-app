import { useState } from "react";
import BusinessPage from "./pages/BusinessPage";
import ProfilePage from "./pages/ProfilePage";
import "./App.css";

const initialData = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    brandName: "",
    brandType: "",
    streetAddress: "",
    city: "",
    zipCode: "",
    taxIdNumber: "",
    coiFile: "",
};

function App() {
    const [page, setPage] = useState(1);
    const [data, setData] = useState(() => ({
        ...initialData,
        ...(JSON.parse(localStorage.getItem("task2-account") || "null") || {}),
    }));
    const [error, setError] = useState("");
    const update = (field, value) =>
        setData((current) => ({ ...current, [field]: value }));
    const save = () =>
        localStorage.setItem("task2-account", JSON.stringify(data));
    const nextPage = () => {
        if (
            Object.values(data)
                .slice(0, 6)
                .some((value) => !value)
        )
            return setError("Please complete all required fields.");
        if (data.password !== data.confirmPassword)
            return setError("Passwords do not match.");
        save();
        setError("");
        setPage(2);
    };
    const finish = () => {
        if (
            [
                data.brandName,
                data.brandType,
                data.streetAddress,
                data.city,
                data.zipCode,
                data.taxIdNumber,
            ].some((value) => !value)
        )
            return setError("Please complete all required fields.");
        save();
        setError("");
        setPage(3);
    };

    return (
        <main className="signup-background min-vh-100 d-flex align-items-center justify-content-center p-3 p-lg-5">
            <section className="signup-card bg-white rounded-4 shadow-lg overflow-hidden w-100">
                <div className="row g-0">
                    <aside className="progress-panel col-lg-4 p-4 p-md-5 text-white">
                        <div className="brand-mark mb-5">N</div>
                        <p className="small text-uppercase fw-semibold opacity-75 mb-2">
                            Get started
                        </p>
                        <h1 className="h3 fw-bold mb-5">Create your account</h1>
                        <div className="step-list">
                            <StepItem
                                number="1"
                                title="Your Profile"
                                text="Personal information"
                                active={page === 1}
                                complete={page > 1}
                            />
                            <StepItem
                                number="2"
                                title="Business Information"
                                text="Tell us about your company"
                                active={page === 2}
                            />
                            <StepItem
                                number="3"
                                title="Confirmation"
                                text="Review your details"
                                active={page === 3}
                            />
                        </div>
                        <div className="abstract-art" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </div>
                    </aside>
                    <div className="col-lg-8">
                        <div className="card-body p-4 p-md-5">
                            {page === 1 && (
                                <ProfilePage data={data} update={update} error={error} />
                            )}
                            {page === 2 && (
                                <BusinessPage data={data} update={update} error={error} />
                            )}
                            {page < 3 && (
                                <div className="d-flex justify-content-between align-items-center mt-4">
                                    <button
                                        className="btn btn-link text-secondary text-decoration-none"
                                        type="button"
                                        onClick={() => setPage(1)}
                                        disabled={page === 1}
                                    >
                                        Back
                                    </button>
                                    <button
                                        className="btn btn-primary px-4"
                                        type="button"
                                        onClick={page === 1 ? nextPage : finish}
                                    >
                                        {page === 1 ? "Next" : "Finish"}
                                    </button>
                                </div>
                            )}
                            {page === 3 && (
                                <div className="text-center py-5">
                                    <div className="display-5 text-primary mb-3">✓</div>
                                    <h2>Registration Complete</h2>
                                    <p className="text-secondary">
                                        Your account information has been saved.
                                    </p>
                                    <button
                                        className="btn btn-primary mt-3"
                                        type="button"
                                        onClick={() => setPage(1)}
                                    >
                                        Start Over
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

function StepItem({ number, title, text, active, complete }) {
    return (
        <div className={`step-item ${active || complete ? "text-white" : ""}`}>
            <span className={`step-number ${active ? "bg-white text-primary" : ""}`}>
                {complete ? "✓" : number}
            </span>
            <span>
                <strong>{title}</strong>
                <small>{text}</small>
            </span>
        </div>
    );
}

export default App;
