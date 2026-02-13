function StatCard({ title, value, icon }){
    return(
        <div className="card">
            <div className="card-header">
                {icon && <span className="card-icon">{icon}</span>}
                <h3>{title}</h3>
            </div>
            <p className="card-value">{value}</p>
        </div>
    )
}
export default StatCard;