import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import MainContent from "../components/MainContent";
import { useNavigate } from "react-router-dom";
import { CaseData, OfficersData } from "../data/data";

function DashboredLayouts() {

  const [showSidebar, setShowSidebar] = useState(true);
  const [activePage, setActivePage] = useState("Dashboard");
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    const savedTheme = localStorage.getItem("isDarkTheme");
    return savedTheme ? JSON.parse(savedTheme) : true;
  });
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("isDarkTheme", JSON.stringify(isDarkTheme));
    document.body.className = isDarkTheme ? "dark-theme" : "light-theme";
  }, [isDarkTheme]);

  const [cases, setCases] = useState(() => {
    const savedCases = localStorage.getItem("cases");
    return savedCases ? JSON.parse(savedCases) : CaseData;
  });

  useEffect(() => {
    localStorage.setItem("cases", JSON.stringify(cases));
  }, [cases]);

  const [officers, setOfficers] = useState(() => {
    const savedOfficers = localStorage.getItem("officers");
    const loadedOfficers = savedOfficers ? JSON.parse(savedOfficers) : OfficersData;

    // Migrate old "On Duty" status to "Active"
    const migratedOfficers = loadedOfficers.map(officer => {
      if (officer.status === "On Duty") {
        return { ...officer, status: "Active" };
      }
      return officer;
    });

    return migratedOfficers;
  });

  useEffect(() => {
    localStorage.setItem("officers", JSON.stringify(officers));
  }, [officers]);


  const toggleSidebar = () => {
    setShowSidebar(!showSidebar);
  }

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  }

  const handleLogout = () => {
    navigate("/login");
  }




  return (
    <div className="dashboard-layout">
      {showSidebar && <Sidebar activePage={activePage} onPageChange={setActivePage} onlogout={handleLogout} />}
      <div>
        <Header toggleSidebar={toggleSidebar} toggleTheme={toggleTheme} isDarkTheme={isDarkTheme} />
        <MainContent
          activePage={activePage}
          cases={cases}
          setCases={setCases}
          officers={officers}
          setOfficers={setOfficers}
        />
      </div>
    </div>
  );
}

export default DashboredLayouts;