
import { useState, useEffect } from "react";
import { getCustomers, deleteCustomer } from "../../services/customerServices";
import { useNavigate } from "react-router-dom";
import Notification from "../../components/common/Notification";
import useNotification from "../../hooks/useNotification";
import "./Customer.css";

function CustomerPage() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");

    const navigate = useNavigate();
    const role = localStorage.getItem("role");
    const isEmployee = role === "EMPLOYEE";

    const {
        notification,
        showNotification,
        closeNotification
    } = useNotification();

    const filteredCustomers = customers.filter((customer) =>
        customer.name.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            setLoading(true);
            const data = await getCustomers();
            setCustomers(data.content);
        } catch (error) {
            console.error(error);
            setError("Failed to load Customers");
        } finally {
            setLoading(false);
        }
    };

    const handleRestrictedAction = () => {
        if (isEmployee) {
            showNotification(
                "Employee not authorized to perform this action."
            );
            return true;
        }
        return false;
    };

    const handleDelete = async (id) => {
        if (handleRestrictedAction()) return;

        const confirmed = window.confirm(
            "Are you sure you want to delete this customer?"
        );

        if (!confirmed) return;

        try {
            await deleteCustomer(id);
            setCustomers((previous) =>
                previous.filter((customer) => customer.id !== id)
            );
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return <p>Loading customers</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="customer-page">

            <Notification
                message={notification?.message}
                type={notification?.type}
                onClose={closeNotification}
            />

            <h1>Customers</h1>

            <div className="customer-actions">

                <button
                    className="add-customer-button"
                    onClick={() => {
                        if (handleRestrictedAction()) return;
                        navigate("/customers/new");
                    }}
                >
                    + Add Customer
                </button>

                <input
                    className="customer-search"
                    type="text"
                    placeholder="Search Customers..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />

            </div>

            <div className="customer-table-card">
                <table className="customer-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Address</th>
                            <th>Plan</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredCustomers.length === 0 ? (
                            <tr>
                                <td colSpan="6">No Customers found</td>
                            </tr>
                        ) : (
                            filteredCustomers.map((customer) => (
                                <tr key={customer.id}>
                                    <td>{customer.name}</td>
                                    <td>{customer.email}</td>
                                    <td>{customer.phone}</td>
                                    <td>{customer.address}</td>
                                    <td>{customer.currentPlan}</td>

                                    <td>
                                        <div className="customer-table-actions">
                                            <button
                                                className="customer-view-button"
                                                onClick={() =>
                                                    navigate(`/customers/${customer.id}`)
                                                }
                                            >
                                                View
                                            </button>

                                            <button
                                                className="customer-edit-button"
                                                onClick={() => {
                                                    if (handleRestrictedAction()) return;
                                                    navigate(`/customers/${customer.id}/edit`);
                                                }}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="customer-delete-button"
                                                onClick={() => handleDelete(customer.id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default CustomerPage;