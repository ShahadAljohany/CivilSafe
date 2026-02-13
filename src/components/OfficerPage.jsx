import { OfficersData, CaseData } from "../data/data";
import { useState } from "react";
import OfficerModule from "./OfficerModule";

function OfficerPage({ officers, setOfficers, cases, setCases }) {

    const [formData, setFormData] = useState({
        name: "",
        rank: "",
        specialization: "",
        status: "",
        assignedCases: [],
    });

    const [showForm, setShowForm] = useState(false);
    const [editingOfficer, setEditingOfficer] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const handleFormSubmit = (e) => {
        e.preventDefault();

        const oldOfficerName =
            editingOfficer !== null
                ? officers.find((o) => o.id === editingOfficer)?.name
                : null;

        if (editingOfficer !== null) {
            setOfficers(
                officers.map((item) =>
                    item.id === editingOfficer
                        ? {
                            ...item,
                            name: formData.name,
                            rank: formData.rank,
                            specialization: formData.specialization,
                            status: formData.status,
                            assignedCases: formData.assignedCases || [],
                        }
                        : item
                )
            );
        } else {
            const newId = officers.length ? Math.max(...officers.map(o => o.id)) + 1 : 1;

            const newOfficer = {
                id: newId,
                name: formData.name,
                rank: formData.rank,
                specialization: formData.specialization,
                status: formData.status,
                assignedCases: formData.assignedCases || [],
            };

            setOfficers([...officers, newOfficer]);

        }

        setCases((prevCases) =>
            prevCases.map((c) => {
                const selected = (formData.assignedCases || []).includes(c.id);

                if (selected) {
                    return { ...c, assignedOfficer: formData.name };
                }

                if (oldOfficerName && c.assignedOfficer === oldOfficerName) {
                    return { ...c, assignedOfficer: "" };
                }

                return c;
            })
        );

        CloseForm();

    };



    const DeleteOfficer = (id) => {
        setOfficers(officers.filter((o) => o.id !== id));
    };

    const handleInputChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };


    const openAddForm = () => {
        setEditingOfficer(null);
        setFormData({
            name: "",
            rank: "",
            specialization: "",
            status: "",
            assignedCases: []
        });
        setShowForm(true);

    }

    const OpenEditForm = (officer) => {
        setEditingOfficer(officer.id);

        const assigned = cases
            .filter((c) => c.assignedOfficer === officer.name)
            .map((c) => c.id);

        setFormData({
            name: officer.name,
            rank: officer.rank,
            specialization: officer.specialization,
            status: officer.status,
            assignedCases: assigned,
        });
        setShowForm(true);
    }



    const CloseForm = () => {
        setEditingOfficer(null);
        setFormData({
            name: "",
            rank: "",
            specialization: "",
            status: "",
            assignedCases: []
        });
        setShowForm(false);
    }



    const getCaseName = (CaseId) => {
        const idNum = Number(CaseId);
        const c = cases.find((x) => x.id === idNum);
        return c ? c.type : "Unknown";
    };

    const filteredOfficers = officers.filter((officer) => {
        const matchesSearch = officer.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === "All" || officer.status === statusFilter;
        return matchesSearch && matchesStatus;
    });



    return (
        <div>
            <OfficerModule showForm={showForm}
                editingOfficer={editingOfficer}
                handleInputChange={handleInputChange}
                formData={formData}
                handleFormSubmit={handleFormSubmit}
                CloseForm={CloseForm}
                cases={cases}
            />
            <div className="page-header">
                <h2>Officers</h2>
                <div className="search-filter-container">
                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="filter-select"
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="On Leave">On Leave</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>
                <button className="btn-add" onClick={openAddForm}>
                    <span>➕</span> Add Officer
                </button>
            </div>
            <table className="Officer-table">
                <thead>
                    <tr>
                        <th>Officer ID</th>
                        <th>Name</th>
                        <th>rank</th>
                        <th>specialization</th>
                        <th>Status</th>
                        <th>Assigned Cases</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredOfficers.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.rank}</td>
                            <td>{item.specialization}</td>
                            <td>
                                <span
                                    className={
                                        item.status === "Active"
                                            ? "badge-available"
                                            : item.status === "On Leave"
                                                ? "badge-leave"
                                                : "badge-inactive"
                                    }
                                >
                                    {item.status}
                                </span>
                            </td>
                            <td>
                                {(item.assignedCases || []).length > 0 ? (
                                    item.assignedCases
                                        .map(Number)
                                        .map((caseId) => {
                                            const c = cases.find((x) => x.id === caseId);

                                            return (
                                                <div key={caseId}>
                                                    {c ? c.type : `Case #${caseId} not found`}
                                                </div>
                                            );
                                        })
                                ) : (
                                    <span>No Cases</span>
                                )}
                            </td>


                            <td>
                                <button className="but-edit" onClick={() => OpenEditForm(item)}> edit</button>
                                <button className="but-delet" onClick={() => DeleteOfficer(item.id)}>delet</button>
                            </td>

                        </tr>

                    ))}
                </tbody>
            </table>
        </div >
    )
}



export default OfficerPage;