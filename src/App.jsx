
import { useEffect, useState } from "react";
import "./App.css";

const emptyForm = {
    company: "",
    role: "",
    date: "",
    status: "Applied",
    description: "",
    url: "",
    notes: ""
};

function App() {
    const [applications, setApplications] = useState(() => {
        const saved = localStorage.getItem("applications");
        return saved ? JSON.parse(saved) : [];
    });

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [selectedApplication, setSelectedApplication] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortOrder, setSortOrder] = useState("newest");

    const [formData, setFormData] = useState(emptyForm);

    useEffect(() => {
        localStorage.setItem(
            "applications",
            JSON.stringify(applications)
        );
    }, [applications]);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (editingId !== null) {
            setApplications(prev =>
                prev.map(app =>
                    app.id === editingId
                        ? { ...formData, id: editingId }
                        : app
                )
            );
        } else {
            setApplications(prev => [
                ...prev,
                { ...formData, id: Date.now() }
            ]);
        }

        resetForm();
    }

    function resetForm() {
        setFormData(emptyForm);
        setEditingId(null);
        setShowForm(false);
    }

    function startNewApplication() {
        resetForm();
        setShowForm(true);
    }

    function editApplication(app) {
        setFormData({
            ...emptyForm,
            ...app
        });

        setEditingId(app.id);
        setSelectedApplication(null);
        setShowForm(true);
    }

    function deleteApplication(id) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (confirmed) {
            setApplications(prev =>
                prev.filter(app => app.id !== id)
            );

            if (editingId === id) {
                resetForm();
            }

            if (selectedApplication?.id === id) {
                setSelectedApplication(null);
            }
        }
    }

    const interviews = applications.filter(
        app => app.status === "Interview"
    ).length;

    const offers = applications.filter(
        app => app.status === "Offer"
    ).length;

    const rejected = applications.filter(
        app => app.status === "Rejected"
    ).length;

    const filteredApplications = applications.filter(app => {
        const search = searchTerm.toLowerCase();

        const matchesSearch =
            app.company.toLowerCase().includes(search) ||
            app.role.toLowerCase().includes(search);

        const matchesStatus =
            statusFilter === "All" ||
            app.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const sortedApplications = [...filteredApplications].sort(
        (a, b) => {
            if (sortOrder === "newest") {
                return b.date.localeCompare(a.date);
            }

            if (sortOrder === "oldest") {
                return a.date.localeCompare(b.date);
            }

            if (sortOrder === "company-asc") {
                return a.company.localeCompare(b.company);
            }

            if (sortOrder === "company-desc") {
                return b.company.localeCompare(a.company);
            }

            return 0;
        }
    );

    return (
        <div className="app">
            <aside className="sidebar">
                <h2>Trackly</h2>

                <nav>
                    <a className="active" href="#dashboard">
                        Dashboard
                    </a>

                    <a href="#applications">
                        Applications
                    </a>
                </nav>
            </aside>

            <main className="main" id="dashboard">
                <header className="topbar">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Keep track of your job search.</p>
                    </div>

                    <button onClick={startNewApplication}>
                        + Add Application
                    </button>
                </header>

                {showForm && (
                    <form
                        className="application-form"
                        onSubmit={handleSubmit}
                    >
                        <h2>
                            {editingId !== null
                                ? "Edit Application"
                                : "New Application"}
                        </h2>

                        <input
                            type="text"
                            name="company"
                            placeholder="Company name"
                            value={formData.company}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="role"
                            placeholder="Job role"
                            value={formData.role}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Offer">Offer</option>
                            <option value="Rejected">Rejected</option>
                        </select>

                        <textarea
                            name="description"
                            placeholder="Job description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                        />

                        <input
                            type="url"
                            name="url"
                            placeholder="Job posting URL (https://...)"
                            value={formData.url}
                            onChange={handleChange}
                        />

                        <textarea
                            name="notes"
                            placeholder="Notes (interview date, recruiter details, etc.)"
                            value={formData.notes}
                            onChange={handleChange}
                            rows="3"
                        />

                        <div className="form-actions">
                            <button type="submit">
                                {editingId !== null
                                    ? "Update Application"
                                    : "Save Application"}
                            </button>

                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}

                <section className="stats">
                    <div className="stat-card">
                        <p>Total Applications</p>
                        <h2>{applications.length}</h2>
                    </div>

                    <div className="stat-card">
                        <p>Interviews</p>
                        <h2>{interviews}</h2>
                    </div>

                    <div className="stat-card">
                        <p>Offers</p>
                        <h2>{offers}</h2>
                    </div>

                    <div className="stat-card">
                        <p>Rejected</p>
                        <h2>{rejected}</h2>
                    </div>
                </section>

                <section className="recent" id="applications">
                    <div className="section-heading">
                        <h2>Recent Applications</h2>

                        <span>
                            {sortedApplications.length} of{" "}
                            {applications.length} applications
                        </span>
                    </div>

                    <div className="application-controls">
                        <input
                            type="text"
                            placeholder="Search company or role..."
                            value={searchTerm}
                            onChange={e =>
                                setSearchTerm(e.target.value)
                            }
                        />

                        <select
                            value={statusFilter}
                            onChange={e =>
                                setStatusFilter(e.target.value)
                            }
                        >
                            <option value="All">All Statuses</option>
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Offer">Offer</option>
                            <option value="Rejected">Rejected</option>
                        </select>

                        <select
                            value={sortOrder}
                            onChange={e =>
                                setSortOrder(e.target.value)
                            }
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="company-asc">Company A–Z</option>
                            <option value="company-desc">Company Z–A</option>
                        </select>
                    </div>

                    {applications.length === 0 ? (
                        <div className="empty-state">
                            <h3>No applications yet</h3>
                            <p>Start tracking your job applications here.</p>
                        </div>
                    ) : sortedApplications.length === 0 ? (
                        <div className="empty-state">
                            <h3>No matching applications</h3>
                            <p>Try changing your search or filter.</p>
                        </div>
                    ) : (
                        <div className="application-list">
                            {sortedApplications.map(app => (
                                <div
                                    className="application-item"
                                    key={app.id}
                                >
                                    <div className="application-details">
                                        <h3>{app.company}</h3>
                                        <p>{app.role}</p>
                                    </div>

                                    <span
                                        className={`status ${app.status.toLowerCase()}`}
                                    >
                                        {app.status}
                                    </span>

                                    <p className="application-date">
                                        {app.date}
                                    </p>

                                    <div className="item-actions">
                                        <button
                                            className="details-btn"
                                            onClick={() =>
                                                setSelectedApplication(app)
                                            }
                                        >
                                            View Details
                                        </button>

                                        <button
                                            className="edit-btn"
                                            onClick={() =>
                                                editApplication(app)
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                deleteApplication(app.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {selectedApplication && (
                    <div
                        className="modal-overlay"
                        onClick={() => setSelectedApplication(null)}
                    >
                        <div
                            className="details-modal"
                            onClick={e => e.stopPropagation()}
                        >
                            <button
                                className="modal-close"
                                onClick={() =>
                                    setSelectedApplication(null)
                                }
                            >
                                ×
                            </button>

                            <h2>{selectedApplication.company}</h2>
                            <h3>{selectedApplication.role}</h3>

                            <span
                                className={`status ${selectedApplication.status.toLowerCase()}`}
                            >
                                {selectedApplication.status}
                            </span>

                            <div className="detail-section">
                                <h4>Application Date</h4>
                                <p>{selectedApplication.date}</p>
                            </div>

                            <div className="detail-section">
                                <h4>Job Description</h4>
                                <p>
                                    {selectedApplication.description ||
                                        "No job description added."}
                                </p>
                            </div>

                            <div className="detail-section">
                                <h4>Notes</h4>
                                <p>
                                    {selectedApplication.notes ||
                                        "No notes added."}
                                </p>
                            </div>

                            {selectedApplication.url && (
                                <a
                                    className="job-link"
                                    href={selectedApplication.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Open Job Posting ↗
                                </a>
                            )}

                            <div className="form-actions">
                                <button
                                    onClick={() =>
                                        editApplication(
                                            selectedApplication
                                        )
                                    }
                                >
                                    Edit Application
                                </button>

                                <button
                                    className="cancel-btn"
                                    onClick={() =>
                                        setSelectedApplication(null)
                                    }
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;
