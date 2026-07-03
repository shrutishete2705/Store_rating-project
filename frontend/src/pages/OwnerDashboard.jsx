import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function OwnerDashboard() {

    const [data, setData] = useState({
        averageRating: 0,
        users: []
    });

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        const token = localStorage.getItem("token");

        const res = await api.get("/owner/dashboard", {

            headers: {
                Authorization: `Bearer ${token}`
            }

        });

        setData(res.data);

    };

    return (

        <>
            <Navbar />

            <div className="container mt-4">

                <h2>Store Owner Dashboard</h2>

                <div className="card shadow p-3 mb-4">

                    <h4>Average Rating</h4>

                    <h1>{data.averageRating || 0}</h1>

                </div>

                <table className="table table-bordered">

                    <thead>

                        <tr>

                            <th>Name</th>
                            <th>Email</th>
                            <th>Rating</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            data.users.map((user, index) => (

                                <tr key={index}>

                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.rating}</td>

                                </tr>

                            ))
                        }

                    </tbody>

                </table>

            </div>

        </>

    );

}

export default OwnerDashboard;