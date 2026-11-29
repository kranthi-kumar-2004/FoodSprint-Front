
import { useState } from "react";
import "../css/Profile.css";

function Profile() {

    const [user, setUser] = useState({
        username: "Prabhas Yamala",
        email: "prabhas@gmail.com",
        mobile: "9876543210",
        image: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
    });

    const [addresses, setAddresses] = useState([
        {
            id: 1,
            type: "Home",
            address: "Kukatpally, Hyderabad, Telangana",
            pincode: "500072"
        },
        {
            id: 2,
            type: "Office",
            address: "Madhapur, Hyderabad, Telangana",
            pincode: "500081"
        }
    ]);

    const [editProfile, setEditProfile] = useState(false);
    const [editAddress, setEditAddress] = useState(null);

    function handleUserChange(e) {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    }

    function handleAddressChange(e) {
        setEditAddress({
            ...editAddress,
            [e.target.name]: e.target.value
        });
    }

    function saveProfile() {
        setEditProfile(false);
    }

    function saveAddress() {
        setAddresses(
            addresses.map((a) =>
                a.id === editAddress.id ? editAddress : a
            )
        );
        setEditAddress(null);
    }

    function addAddress() {
        const newAddress = {
            id: Date.now(),
            type: "New Address",
            address: "Enter your address",
            pincode: ""
        };

        setAddresses([...addresses, newAddress]);
        setEditAddress(newAddress);
    }

    return (
        <div className="profile-page">

            <div className="profile-container1">

                <h2>My Profile</h2>
                <p className="subtitle">
                    Manage your personal information and addresses
                </p>

                {/* Profile Details */}

                <div className="profile-card">

                    <div className="profile-top">

                        <img
                            src={user.image}
                            alt="Profile"
                            className="profile-img"
                        />

                        <div>
                            <h2>{user.username}</h2>
                            <p>{user.email}</p>
                        </div>

                    </div>

                    <hr />

                    {editProfile ? (

                        <div className="edit-details">

                            <label>Username</label>
                            <input
                                name="username"
                                value={user.username}
                                onChange={handleUserChange}
                            />

                            <label>Email</label>
                            <input
                                name="email"
                                value={user.email}
                                onChange={handleUserChange}
                            />

                            <label>Mobile Number</label>
                            <input
                                name="mobile"
                                value={user.mobile}
                                onChange={handleUserChange}
                            />

                            <button onClick={saveProfile}>
                                Save Changes
                            </button>

                        </div>

                    ) : (

                        <div className="user-info">

                            <div>
                                <span>Username</span>
                                <h4>{user.username}</h4>
                            </div>

                            <div>
                                <span>Email Address</span>
                                <h4>{user.email}</h4>
                            </div>

                            <div>
                                <span>Mobile Number</span>
                                <h4>{user.mobile}</h4>
                            </div>

                            <button onClick={() => setEditProfile(true)}>
                                Edit Profile
                            </button>

                        </div>

                    )}

                </div>

                {/* Saved Addresses */}

                <div className="address-section">

                    <div className="address-heading">
                        <div>
                            <h2>Saved Addresses</h2>
                            <p>Manage your delivery locations</p>
                        </div>

                        <button onClick={addAddress}>
                            + Add Address
                        </button>
                    </div>

                    <div className="address-list">

                        {addresses.map((address) => (

                            <div className="address-card" key={address.id}>

                                {editAddress?.id === address.id ? (

                                    <div className="address-edit">

                                        <label>Address Type</label>
                                        <input
                                            name="type"
                                            value={editAddress.type}
                                            onChange={handleAddressChange}
                                        />

                                        <label>Full Address</label>
                                        <textarea
                                            name="address"
                                            value={editAddress.address}
                                            onChange={handleAddressChange}
                                        />

                                        <label>Pincode</label>
                                        <input
                                            name="pincode"
                                            value={editAddress.pincode}
                                            onChange={handleAddressChange}
                                        />

                                        <button onClick={saveAddress}>
                                            Save Address
                                        </button>

                                        <button
                                            className="cancel-btn"
                                            onClick={() => setEditAddress(null)}
                                        >
                                            Cancel
                                        </button>

                                    </div>

                                ) : (

                                    <div className="address-content">

                                        <div className="address-icon">
                                            📍
                                        </div>

                                        <div className="address-details">
                                            <h3>{address.type}</h3>
                                            <p>{address.address}</p>
                                            <p>PIN: {address.pincode}</p>
                                        </div>

                                        <button
                                            onClick={() => setEditAddress({...address})}
                                        >
                                            Edit
                                        </button>

                                    </div>

                                )}

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Profile;
