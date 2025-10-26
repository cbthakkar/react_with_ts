import { useNavigate } from "react-router-dom";

const Dashboard = () => {

    const navigate = useNavigate();

    const logoutFuc = () => {
        // Implement logout functionality here
        localStorage.removeItem("token");
        navigate("/");
    }
    return (
        <div>
            <button className="" onClick={logoutFuc}>Logout</button>
            <h1>Dashboard</h1>
            <p>Welcome to the dashboard!</p>
        </div>
    );
};

export default Dashboard;