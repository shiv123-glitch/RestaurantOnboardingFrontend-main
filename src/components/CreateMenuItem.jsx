import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from '../axiosConfig';
import { FaBackward } from "react-icons/fa";

function CreateMenuItem() {
  const [menuItems, setMenuItems] = useState({
    itemTitle: '',
    price: '',
  });
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState('Upload Image...');
  const [userId, setUserId] = useState(null);

  const navigate = useNavigate();

  // Retrieve userId from localStorage when component mounts
  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    console.log("Retrieved userId from localStorage:", storedUserId); // Debugging
    if (!storedUserId) {
      toast.error("User not authenticated! Please log in.");
      navigate("/login"); // Redirect to login page if userId is missing
    }
    setUserId(storedUserId);
  }, [navigate]);

  const onChange = (e) => {
    if (e.target.name === 'imageUrl') {
      setFile(e.target.files[0]);
      setFileName(e.target.files[0].name);
    } else {
      setMenuItems({ ...menuItems, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!menuItems.itemTitle || !menuItems.price) {
      toast.error("Item title and price are required!");
      return;
    }

    if (!userId) {
      toast.error("User not authenticated! Please log in again.");
      return;
    }

    const formData = new FormData();
    if (file) {
      formData.append('file', file);
    } else {
      toast.error("Please upload an image.");
      return;
    }

    formData.append('itemTitle', menuItems.itemTitle);
    formData.append('price', menuItems.price);
    formData.append('userId', userId);

    try {
      console.log("Sending request with userId:", userId); // Debugging
      const response = await axios.post('/api/restaurant/addMenuItem', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${localStorage.getItem("token")}`,
        },
      });

      console.log("Server Response:", response);
      toast.success("Product added successfully");
      navigate(-1);
    } catch (err) {
      console.error("Server Error:", err.response?.data || err.message);
      toast.error(err.response?.data?.message || "Failed to add product");
    }
  };

  return (
    <div>
      <button onClick={() => navigate(-1)} className="w-[5.5vw] ml-12 mt-4 py-1 font-semibold text-white text-lg bg-red-800 rounded-lg hover:bg-red-700 transition duration-200 flex items-center justify-center gap-2">
        <FaBackward /> Back
      </button>
      <div className="flex items-center justify-center min-h-[90vh] bg-[#FFFFFF]">
        <div className="flex rounded-lg overflow-hidden max-w-[60vw] w-full">
          <div className='w-1/2'>
            <img className='w-full h-full object-contain' src="https://res.cloudinary.com/dqsqywrrk/image/upload/v1723284124/uploadFolder/rjzuuq4rntgjc1bfgrka.jpg" alt="Preview" />
          </div>

          <div className="w-full md:w-1/2 p-8">
            <form onSubmit={handleSubmit} className="space-y-5 shadow-xl p-8 py-11">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Add New Menu Item</h2>
              <div>
                <label htmlFor="file_input" className="block text-m font-semibold text-gray-700 mb-2">Upload Image</label>
                <input
                  id="file_input"
                  type="file"
                  name="imageUrl"
                  onChange={onChange}
                  className="hidden"
                />
                <label htmlFor="file_input" className="flex items-center justify-between border border-gray-300 bg-white/80 shadow-xl rounded-md p-2 cursor-pointer">
                  <span className="text-gray-600">{fileName}</span>
                  <span className="bg-gray-200 text-gray-500 px-3 py-1 rounded-md">Choose File</span>
                </label>
              </div>
              <div>
                <label htmlFor="itemTitle" className="block text-m font-semibold text-gray-700">Item Name</label>
                <input
                  type="text"
                  name="itemTitle"
                  value={menuItems.itemTitle}
                  onChange={onChange}
                  className="mt-1 border border-gray-300 rounded-md w-full p-3 shadow-xl focus:outline-none focus:ring-2 focus:ring-red-800 focus:border-transparent"
                  placeholder="Enter item name"
                  required
                />
              </div>
              <div>
                <label htmlFor="price" className="block text-m font-semibold text-gray-700">Price</label>
                <input
                  type="number"
                  name="price"
                  value={menuItems.price}
                  onChange={onChange}
                  className="mt-1 border border-gray-300 rounded-md w-full p-3 shadow-xl focus:outline-none focus:ring-2 focus:ring-red-800 focus:border-transparent"
                  placeholder="Enter price"
                  required
                />
              </div>
              <button type="submit" className="w-full bg-red-800 text-white py-2 rounded-lg text-lg font-semibold hover:bg-red-700 transition duration-200">
                Add New Item
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateMenuItem;
