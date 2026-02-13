function OfficerModule({
    showForm,
    editingOfficer,
    formData,
    handleInputChange,
    handleFormSubmit,
    CloseForm,
    cases
}) {
    return (
        <>
            {showForm && (
                <div className="model-overlay">
                    <div className="model">
                        <h2>{editingOfficer ? "Edit Officer" : "Add Officer"}</h2>

                        <form onSubmit={handleFormSubmit}>
                            <div className="form-groub">
                                <label>Name:</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    name="name"
                                    required
                                />
                            </div>

                            <div className="form-groub">
                                <label>Rank:</label>
                                <input
                                    type="text"
                                    value={formData.rank}
                                    onChange={handleInputChange}
                                    name="rank"
                                    required
                                />
                            </div>

                            <div className="form-groub">
                                <label>Specialization:</label>
                                <input
                                    type="text"
                                    value={formData.specialization}
                                    onChange={handleInputChange}
                                    name="specialization"
                                    required
                                />
                            </div>

                            <div className="form-groub">
                                <label>Status:</label>
                                <select
                                    value={formData.status}
                                    onChange={handleInputChange}
                                    name="status"
                                    required
                                >
                                    <option value="">Select Status</option>
                                    <option value="Active">Active</option>
                                    <option value="On Leave">On Leave</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>

                            <div className="form-groub">
                                <label>Assign Unassigned Cases:</label>

                                {cases
                                    .filter((c) => {
                                        const isUnassigned =
                                            !c.assignedOfficer || c.assignedOfficer.trim() === "";

                                        const alreadyAssignedToThisOfficer =
                                            (formData.assignedCases || []).includes(c.id);

                                        return isUnassigned || alreadyAssignedToThisOfficer;
                                    })
                                    .map((c) => (
                                        <label
                                            key={c.id}
                                            style={{
                                                display: "flex",
                                                gap: "10px",
                                                alignItems: "center",
                                                margin: "8px 0",
                                            }}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={(formData.assignedCases || []).includes(c.id)}
                                                onChange={(e) => {
                                                    const checked = e.target.checked;
                                                    const current = (formData.assignedCases || []).map(Number);
                                                    const caseId = Number(c.id);

                                                    let next;
                                                    if (checked) {
                                                        next = Array.from(new Set([...current, caseId]));  
                                                    } else {
                                                        next = current.filter((id) => id !== caseId);
                                                    }

                                                    handleInputChange({
                                                        target: { name: "assignedCases", value: next },
                                                    });

                                                }}
                                            />
                                            <span>
                                                #{c.id} — {c.type} ({c.city})
                                            </span>
                                        </label>
                                    ))}

                                {cases.filter(
                                    (c) => !c.assignedOfficer || c.assignedOfficer.trim() === ""
                                ).length === 0 && (
                                        <p style={{ opacity: 0.7 }}>No unassigned cases available.</p>
                                    )}
                            </div>

                            <button type="submit" className="btn-submit">
                                {editingOfficer ? "Update Officer" : "Add Officer"}
                            </button>
                            <button type="button" className="btn-cancel" onClick={CloseForm}>
                                Cancel
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

export default OfficerModule;
