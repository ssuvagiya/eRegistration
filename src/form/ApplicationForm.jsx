import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ApplicationFormMarathi = () => {
  const [formData, setFormData] = useState({});
  const Navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("फॉर्म सबमिट झाला");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow-md space-y-6"
    >
      <h2 className="text-2xl font-bold text-center text-green-700">
        तक्रारदाराला भरावयाचा अर्ज
      </h2>

      {/* नाव */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block mb-1 font-semibold">तुमचं नाव</label>
          <input
            name="firstName"
            type="text"
            placeholder="उदाहरण: संजय"
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">मधले नाव</label>
          <input
            name="middleName"
            type="text"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">आडनाव</label>
          <input
            name="lastName"
            type="text"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>
      </div>

      {/* लिंग आणि गाव */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 font-semibold">लिंग</label>
          <select
            name="gender"
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          >
            <option value="">-- निवडा --</option>
            <option value="पुरुष">पुरुष</option>
            <option value="स्त्री">स्त्री</option>
            <option value="इतर">इतर</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 font-semibold">गाव निवडा</label>
          <select
            name="village"
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          >
            <option value="">-- निवडा --</option>
            <option value="पाट">पाट</option>
            <option value="नगर">नगर</option>
          </select>
        </div>
      </div>

      {/* संपर्क माहिती */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block mb-1 font-semibold">मोबाईल नंबर</label>
          <input
            name="mobile"
            type="text"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">ई-मेल</label>
          <input
            name="email"
            type="email"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">आधार क्रमांक</label>
          <input
            name="aadhaar"
            type="text"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>
      </div>

      {/* विभाग */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block mb-1 font-semibold">विभाग</label>
          <select
            name="department"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">-- निवडा --</option>
            <option value="कृषी">कृषी</option>
            <option value="महसूल">महसूल</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 font-semibold">उपविभाग</label>
          <select
            name="subDepartment"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">-- निवडा --</option>
            <option value="उपविभाग 1">उपविभाग 1</option>
            <option value="उपविभाग 2">उपविभाग 2</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 font-semibold">कोणाच्या विरुद्ध?</label>
          <select
            name="issueType"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">-- निवडा --</option>
            <option value="नोकर">नोकर</option>
            <option value="अधिकारी">अधिकारी</option>
          </select>
        </div>
      </div>

      {/* जिल्हा आणि तक्रार संक्षेप */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 font-semibold">जिल्हा</label>
          <select
            name="district"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">-- निवडा --</option>
            <option value="पुणे">पुणे</option>
            <option value="अहमदनगर">अहमदनगर</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 font-semibold">तक्रार संक्षेप</label>
          <textarea
            name="description"
            rows="4"
            maxLength={250}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          ></textarea>
        </div>
      </div>

      {/* File Upload */}
      <div>
        <label className="block mb-1 font-semibold">फाईल अपलोड करा</label>
        <input
          type="file"
          name="file"
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-sm text-gray-500 mt-1">* फाईल ४MB पेक्षा मोठी नसावी</p>
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          सबमिट
        </button>
        <button
          type="reset"
          className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
          onClick={()=>{Navigate("/")}}
        >
          रद्द करा
        </button>
      </div>
    </form>
  );
};

export default ApplicationFormMarathi;
