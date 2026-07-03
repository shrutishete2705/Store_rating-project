import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function UserDashboard() {

    const [stores, setStores] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadStores();
    }, []);

    const token = localStorage.getItem("token");

    const loadStores = async () => {

        try {

            const res = await api.get("/stores", {

                headers: {
                    Authorization: `Bearer ${token}`
                }

            });

            setStores(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const searchStore = async () => {

        try {

            const res = await api.get(

                `/stores/search?search=${search}`,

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

    return (

        <>
            <Navbar />

            <div className="container mt-4">

                <h2>User Dashboard</h2>

                <div className="row">

                    <div className="col-md-8">

                        <input

                            className="form-control"

                            placeholder="Search Store"

                            onChange={(e) => setSearch(e.target.value)}

                        />

                    </div>

                    <div className="col-md-4">

                        <button

                            className="btn btn-primary"

                            onClick={searchStore}

                        >

                            Search

                        </button>

                    </div>

                </div>

                <table className="table table-bordered mt-4">

                    <thead>

                        <tr>

                            <th>Name</th>

                            <th>Address</th>

                            <th>Overall Rating</th>

                            <th>Rate</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            stores.map((store) => (

                                <StoreRow

                                    key={store.id}

                                    store={store}

                                />

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </>

    );

}

function StoreRow({ store }) {

    const [rating, setRating] = useState(5);

    const token = localStorage.getItem("token");

    const submitRating = async () => {

        try {

            await api.post(

                "/ratings",

                {

                    store_id: store.id,

                    rating

                },

                {

                    headers: {
                        Authorization: `Bearer ${token}`
                    }

                }

            );

            alert("Rating Submitted");

        }

        catch (err) {

            alert(err.response?.data?.message || "Error");

        }

    };

    return (

        <tr>

            <td>{store.name}</td>

            <td>{store.address}</td>

            <td>{store.overall_rating || "No Ratings"}</td>

            <td>

                <select

                    className="form-select"

                    onChange={(e) => setRating(Number(e.target.value))}

                >

                    <option value="1">1</option>

                    <option value="2">2</option>

                    <option value="3">3</option>

                    <option value="4">4</option>

                    <option value="5">5</option>

                </select>

                <button

                    className="btn btn-success mt-2"

                    onClick={submitRating}

                >

                    Submit

                </button>

            </td>

        </tr>

    );

}

export default UserDashboard;