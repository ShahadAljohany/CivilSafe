function Sidebar({activePage , onPageChange , onlogout}) {
    const navItem = [
        { id: "Dashboard", label: "Dashboard", icon: "📊" },
        { id: "Cases", label: "Cases", icon: "📋" },
        { id: "Officers", label: "Officers", icon: "👮" },
        { id: "Weather", label: "Weather", icon: "🌤️" },
    ]

    return (
        <aside className="sidebar">
            <h2> CivilSafe </h2>
            <nav>
                <ul className="nav-list">
                    {navItem.map((item) => (
                        <li key={item.id}
                            className={ activePage === item.id ? 'nav-item active' : 'nav-title'}
                            onClick={() => onPageChange(item.id)}
                            >
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                        </li>
                    ))}
                    <button className="btn-logout" onClick={onlogout}>
                        <span>🚪</span> Logout
                    </button>
                </ul>
            </nav>
        </aside>
    );
}
export default Sidebar;