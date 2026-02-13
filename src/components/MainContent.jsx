import StatCard from "./StatCard";
import CasesPage from "./CasesPage";
import OfficerPage from "./OfficerPage";
import WetherAPI from "./WetherAPI";
import CasesStatus from "./CasesStatus";


function MainContent({ activePage, cases, setCases, officers, setOfficers }) {

    const totalCases = cases.length;
    const totalOfficers = officers.length;
    const totalHighSeverity = cases.filter(c => c.severity === "High").length;

    if (activePage === "Cases") {
        return (
            <main className="main-content">
                <CasesPage
                    cases={cases}
                    setCases={setCases}
                    officers={officers}
                />
            </main>
        );
    }

    if (activePage === "Officers") {
        return (
            <main className="main-content">
                <OfficerPage
                    officers={officers}
                    setOfficers={setOfficers}
                    cases={cases}
                    setCases={setCases}
                />

            </main>
        );
    }

    if (activePage === "Weather") {
        return (
            <main className="main-content">
                <WetherAPI />
            </main>
        );
    }

    return (
        <div className="main-content">
            <h2> Admin Dashboard</h2>
            <div className="card-grid">
                <StatCard title="Total Cases" value={totalCases} icon="📋" />
                <StatCard title="Total Officers" value={totalOfficers} icon="👮" />
                <StatCard title="Total High Severity" value={totalHighSeverity} icon="⚠️" />

            </div>

            <CasesStatus cases={cases} />
        </div>
    );
}
export default MainContent;