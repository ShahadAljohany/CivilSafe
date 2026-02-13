
function CaseModule({ showForm, editingCase, handelInputChange, formData, handleFormSubmit, CloseForm, officers }) {
    return (
        <>
            {showForm && (
                <div className="model-overlay">
                    <div className="model">
                        <h2>{editingCase ? "Edit Case" : "Add Case"}</h2>
                        <form onSubmit={handleFormSubmit} >
                            <div className="form-groub">
                                <label>Type:</label>
                                <select
                                    value={formData.type}
                                    onChange={handelInputChange}
                                    name="type"
                                    required
                                >
                                    <option value="">Select Type</option>
                                    <option value="Fire">Fire</option>
                                    <option value="Flood">Flood</option>
                                    <option value="Accident">Accident</option>
                                    <option value="Storm">Storm</option>
                                    <option value="Rescue">Rescue</option>
                                    <option value="Medical Emergency">Medical Emergency</option>
                                </select>
                            </div>

                            <div className="form-groub">
                                <label>city:</label>
                                <input type="text" value={formData.city} onChange={handelInputChange} name="city" required />
                            </div>

                            <div className="form-groub">

                                <label>description:</label>
                                <input type="text" value={formData.description} onChange={handelInputChange} name="description" required />
                            </div>

                            <div className="form-groub">

                                <label>severity:</label>
                                <select value={formData.severity} onChange={handelInputChange} name="severity" required>
                                    <option value="">Select Severity</option>
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>

                            <div className="form-groub">
                                <label>Status:</label>
                                <select value={formData.status} onChange={handelInputChange} name="status" required>
                                    <option value="">Select Status</option>
                                    <option value="Open">Open</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Resolved">Resolved</option>
                                </select>
                            </div>
                            <div className="form-groub">
                                <label>Assigned Officer:</label>
                                <select
                                    value={formData.assignedOfficer}
                                    onChange={handelInputChange}
                                    name="assignedOfficer"

                                >
                                    <option value="">Select Officer</option>
                                    {officers.map((o) => (
                                        <option key={o.id} value={o.name}>
                                            {o.name}
                                        </option>
                                    ))}
                                </select>
                            </div>



                            <button type="submit" >{editingCase ? "Update" : "Add"}</button>
                            <button type="button" onClick={CloseForm}>Cancel</button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

export default CaseModule;