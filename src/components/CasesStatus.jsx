import BarChart from "./BarChart";
import LineChart from "./LineChart";

function CasesStatus({ cases }) {

    const total = cases.length;
    const open = cases.filter(c => c.status === "Open").length;
    const inProgress = cases.filter(c => c.status === "In Progress").length;
    const resolved = cases.filter(c => c.status === "Resolved").length;

    const Fire = cases.filter(c => c.type === "Fire").length;
    const Flood = cases.filter(c => c.type === "Flood").length;
    const Accident = cases.filter(c => c.type === "Accident").length;
    const Storm = cases.filter(c => c.type === "Storm").length;
    const Rescue = cases.filter(c => c.type === "Rescue").length;
    const MedicalEmergency = cases.filter(c => c.type === "Medical Emergency").length;

    const statusData = [
        { label: "Open", value: open, color: "blue" },
        { label: "In Progress", value: inProgress, color: "orange" },
        { label: "Resolved", value: resolved, color: "green" }
    ];

    const typeData = [
        { label: "Fire", value: Fire, color: "red" },
        { label: "Flood", value: Flood, color: "blue" },
        { label: "Accident", value: Accident, color: "yellow" },
        { label: "Storm", value: Storm, color: "gray" },
        { label: "Rescue", value: Rescue, color: "purple" },
        { label: "Medical", value: MedicalEmergency, color: "pink" }
    ];

    return (
        <div className="cases-status-container">
            <div className="charts-wrapper">
                <LineChart data={statusData} title="Cases Status" />
                <BarChart data={typeData} title="Cases by Type" />
            </div>
        </div>
    );
}
export default CasesStatus;
