import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AccountDetails = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    bankName: "",
    accountNumber: "",
    ifsc: "",
    upi: ""
  });

  const token = JSON.parse(localStorage.getItem('user'))?.token;

  useEffect(() => {
    if (!token) return navigate("/login");
    fetch("/api/account", {
      headers: {
        Authorization: `Bearer ${token}`,
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data && data.bankName) {
          setFormData(data);
        }
      })
      .catch(err => console.log("Error loading account details", err));
  }, [token, navigate]);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("/api/account", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(data => {
        alert("Account details updated successfully");
      })
      .catch(err => {
        console.log("Submit error", err);
        alert("Failed to update account");
      });
  };

  return (
    <div className="p-4 bg-gradient-to-b from-green-100 to-green-300 min-h-screen">
      <h2 className="text-xl font-bold mb-4">Account Details</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="bankName"
          placeholder="Bank Name"
          value={formData.bankName}
          onChange={handleChange}
          className="w-full p-2 rounded border"
        />
        <input
          type="text"
          name="accountNumber"
          placeholder="Account Number"
          value={formData.accountNumber}
          onChange={handleChange}
          className="w-full p-2 rounded border"
        />
        <input
          type="text"
          name="ifsc"
          placeholder="IFSC Code"
          value={formData.ifsc}
          onChange={handleChange}
          className="w-full p-2 rounded border"
        />
        <input
          type="text"
          name="upi"
          placeholder="UPI ID"
          value={formData.upi}
          onChange={handleChange}
          className="w-full p-2 rounded border"
        />
        <button type="submit" className="bg-green-600 text-white py-2 px-4 rounded">
          Save Details
        </button>
      </form>
    </div>
  );
};

export default AccountDetails;
