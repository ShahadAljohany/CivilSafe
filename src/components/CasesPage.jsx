import { useState } from "react";
import CaseModule from "./CaseModule";
import { CaseData } from "../data/data";


function CasesPage({ cases, setCases, officers }) {



    const [formData, setFormData] = useState({
        type: "",
        city: "",
        description: "",
        severity: "",
        status: "",
        assignedOfficer: "",
    });

    const [showForm, setShowForm] = useState(false);
    const [editingCase, setEditingCase] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [severityFilter, setSeverityFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");

    const handleFormSubmit = (e) => {
        e.preventDefault();


        if (editingCase !== null) {
            setCases(
                CaseData.map((item) =>
                    item.id === editingCase
                        ? {
                            ...item,
                            type: formData.type,
                            city: formData.city,
                            description: formData.description,
                            severity: formData.severity,
                            status: formData.status,
                            assignedOfficer: formData.assignedOfficer,
                        }
                        : item
                )
            );
        } else {
            const newCaseData = {
                id: CaseData.length ? Math.max(...CaseData.map(c => c.id)) + 1 : 1,
                type: formData.type,
                city: formData.city,
                description: formData.description,
                severity: formData.severity,
                status: formData.status,
                assignedOfficer: formData.assignedOfficer,
            };

            setCases([...cases, newCaseData]);
        }
        CloseForm();
    };

    const deleteCase = (id) => {
        setCases(cases.filter((almadrood) => almadrood.id !== id));
    }

    const handelInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const openAddForm = () => {
        setEditingCase(null);
        setFormData({
            type: "",
            city: "",
            description: "",
            severity: "",
            status: "",
            assignedOfficer: "",
        });
        setShowForm(true);

    }
    const openEditForm = (Cases) => {
        setEditingCase(Cases.id);
        setFormData({
            type: Cases.type,
            city: Cases.city,
            description: Cases.description,
            severity: Cases.severity,
            status: Cases.status,
            assignedOfficer: Cases.assignedOfficer,
        });
        setShowForm(true);
    }

    const CloseForm = () => {
        setEditingCase(null);
        setFormData({
            type: "",
            city: "",
            description: "",
            severity: "",
            status: "",
            assignedOfficer: "",
        });
        setShowForm(false);
    }


    const getStatusClass = (status) => {
        switch (status) {
            case "Open":
                return "badge-open";
            case "In Progress":
                return "badge-progress";
            case "Resolved":
                return "badge-resolved";
            default:
                return "";
        }
    };

    const filteredCases = cases.filter((caseItem) => {
        const matchesSearch = caseItem.type.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSeverity = severityFilter === "All" || caseItem.severity === severityFilter;
        const matchesStatus = statusFilter === "All" || caseItem.status === statusFilter;
        return matchesSearch && matchesSeverity && matchesStatus;
    });


    return (
        <div>
            <CaseModule showForm={showForm}
                editingCase={editingCase}
                handelInputChange={handelInputChange}
                formData={formData}
                handleFormSubmit={handleFormSubmit}
                CloseForm={CloseForm}
                officers={officers}
                 />

            <div className="page-header">
                <h2>Cases </h2>
                <div className="search-filter-container">
                    <input
                        type="text"
                        placeholder="Search by case type..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                    <select
                        value={severityFilter}
                        onChange={(e) => setSeverityFilter(e.target.value)}
                        className="filter-select"
                    >
                        <option value="All">All Severity</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="filter-select"
                    >
                        <option value="All">All Status</option>
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                </div>
                <button className="btn-add" onClick={openAddForm}>
                    <span>➕</span> Add Case
                </button>
            </div>
            <table className="Case-table">
                <thead>
                    <tr>
                        <th>Case id</th>
                        <th>Case Type</th>
                        <th>City</th>
                        <th>Description</th>
                        <th>Severity</th>
                        <th>Status</th>
                        <th>Assigned Officer</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredCases.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.type}</td>
                            <td>{item.city}</td>
                            <td>{item.description}</td>
                            <td>{item.severity}</td>
                            <td>
                                <span className={getStatusClass(item.status)}>
                                    {item.status}
                                </span>
                            </td>

                            <td>{item.assignedOfficer}</td>


                            <td>
                                <button className="but-edit" onClick={() => openEditForm(item)}> edit</button>
                                <button className="but-delet" onClick={() => deleteCase(item.id)}>delet</button>
                            </td>

                        </tr>

                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default CasesPage;