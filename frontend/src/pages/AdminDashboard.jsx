import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function AdminDashboard() {

    const token = localStorage.getItem("token");

    const [dashboard, setDashboard] = useState({
        totalUsers: 0,
        totalStores: 0,
        totalRatings: 0
    });

    const [users, setUsers] = useState([]);
    const [stores, setStores] = useState([]);

    const [userSort, setUserSort] = useState("name");
    const [storeSort, setStoreSort] = useState("name");

    const [storeForm, setStoreForm] = useState({
        name: "",
        email: "",
        address: ""
    });

    useEffect(() => {

        loadDashboard();

    }, []);

    useEffect(() => {

        loadUsers(userSort);

    }, [userSort]);

    useEffect(() => {

        loadStores(storeSort);

    }, [storeSort]);

    const loadDashboard = async () => {

        try {

            const res = await api.get("/admin/dashboard", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setDashboard(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const loadUsers = async (sort = "name") => {

        try {

            const res = await api.get(
                `/admin/users?sort=${sort}&order=ASC`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const loadStores = async (sort = "name") => {

        try {

            const res = await api.get(
                `/admin/stores?sort=${sort}&order=ASC`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setStores(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const addStore = async () => {

        if (
            !storeForm.name ||
            !storeForm.email ||
            !storeForm.address
        ) {

            alert("Please fill all fields");
            return;

        }

        try {

            await api.post(
                "/admin/add-store",
                storeForm,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Store Added Successfully");

            setStoreForm({
                name: "",
                email: "",
                address: ""
            });

            loadDashboard();
            loadStores(storeSort);

        } catch (err) {

            alert(err.response?.data?.message || "Error");

        }

    };

    return (

        <>
            <Navbar />

            <div className="container mt-4">

                <h2 className="mb-4">Admin Dashboard</h2>

                <div className="row">

                    <div className="col-md-4">

                        <div className="card text-center shadow">

                            <div className="card-body">

                                <h5>Total Users</h5>

                                <h2>{dashboard.totalUsers}</h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="card text-center shadow">

                            <div className="card-body">

                                <h5>Total Stores</h5>

                                <h2>{dashboard.totalStores}</h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="card text-center shadow">

                            <div className="card-body">

                                <h5>Total Ratings</h5>

                                <h2>{dashboard.totalRatings}</h2>

                            </div>

                        </div>

                    </div>

                </div>

                <hr className="my-5" />

                <h3>Users</h3>

                <div className="mb-3">

                    <select
                        className="form-select w-25"
                        value={userSort}
                        onChange={(e) => setUserSort(e.target.value)}
                    >

                        <option value="name">Sort by Name</option>
                        <option value="email">Sort by Email</option>
                        <option value="address">Sort by Address</option>
                        <option value="role">Sort by Role</option>

                    </select>

                </div>

                <table className="table table-bordered table-hover">

                    <thead className="table-dark">

                        <tr>

                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Address</th>
                            <th>Role</th>

                        </tr>

                    </thead>

                    <tbody>

                        {users.map((user) => (

                            <tr key={user.id}>

                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.address}</td>
                                <td>{user.role}</td>

                            </tr>

                        ))}

                    </tbody>

                </table>

                <hr className="my-5" />

                <h3>Add Store</h3>

                <div className="card shadow p-4 mb-5">

                    <input
                        className="form-control mb-3"
                        placeholder="Store Name"
                        value={storeForm.name}
                        onChange={(e) =>
                            setStoreForm({
                                ...storeForm,
                                name: e.target.value
                            })
                        }
                    />

                    <input
                        className="form-control mb-3"
                        placeholder="Store Email"
                        value={storeForm.email}
                        onChange={(e) =>
                            setStoreForm({
                                ...storeForm,
                                email: e.target.value
                            })
                        }
                    />

                    <textarea
                        className="form-control mb-3"
                        placeholder="Store Address"
                        value={storeForm.address}
                        onChange={(e) =>
                            setStoreForm({
                                ...storeForm,
                                address: e.target.value
                            })
                        }
                    />

                    <button
                        className="btn btn-success"
                        onClick={addStore}
                    >
                        Add Store
                    </button>

                </div>

                <h3>Stores</h3>

                <div className="mb-3">

                    <select
                        className="form-select w-25"
                        value={storeSort}
                        onChange={(e) => setStoreSort(e.target.value)}
                    >

                        <option value="name">Sort by Name</option>
                        <option value="email">Sort by Email</option>
                        <option value="address">Sort by Address</option>

                    </select>

                </div>

                <table className="table table-striped table-hover">

                    <thead className="table-dark">

                        <tr>

                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Address</th>
                            <th>Rating</th>

                        </tr>

                    </thead>

                    <tbody>

                        {stores.map((store) => (

                            <tr key={store.id}>

                                <td>{store.id}</td>
                                <td>{store.name}</td>
                                <td>{store.email}</td>
                                <td>{store.address}</td>
                                <td>{store.overall_rating || "No Ratings"}</td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </>
    );

}

export default AdminDashboard;