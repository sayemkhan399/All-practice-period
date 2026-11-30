import { AuthContext } from "../../providers/AuthProvider.jsx";
import React, { useContext, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const AccountPage = () => {
  const { createUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [previewImage, setPreviewImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const uploadImageToImgBB = async (image) => {
    const formData = new FormData();
    formData.append("image", image);

    const apiKey = "641cb5640ee89071a3027688a286f291"; // Your ImgBB API key
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    return data?.data?.url;
  };

  const handleSignup = async (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const mobile = form.mobile.value;
    const password = form.password.value;
    const bloodType = form.bloodType.value;

    try {
      const result = await createUser(email, password);
      console.log("User created:", result.user);
      let uploadedImageUrl = "";

      if (imageFile) {
        uploadedImageUrl = await uploadImageToImgBB(imageFile);
      }

      const newUser = {
        name,
        email,
        mobile,
        bloodType,
        image: uploadedImageUrl,
        isActive: true,
      };

      const res = await fetch("http://localhost:5005/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      const data = await res.json();

      if (data.insertedId) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Account created successfully!",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Signup Failed",
        text: error.message,
      });
    }
  };

  return (
    <div className="w-full max-h-screen flex flex-col items-center justify-start py-10 px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 text-gray-800">Create an Account</h1>

      <form onSubmit={handleSignup} className="w-full max-w-2xl bg-white shadow-2xl rounded-2xl p-8 space-y-4">
        <div className="flex flex-col items-center">
          {previewImage && (
            <img
              src={previewImage}
              alt="Profile Preview"
              className="rounded-full w-24 h-24 object-cover ring-4 ring-green-400 mb-2"
            />
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="file-input file-input-bordered w-full max-w-xs"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Full Name</label>
            <input
              type="text"
              name="name"
              className="input input-bordered w-full"
              placeholder="Your full name"
              required
            />
          </div>

          <div>
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input input-bordered w-full"
              placeholder="Email"
              required
            />
          </div>

          <div>
            <label className="label">Mobile Number</label>
            <input
              type="number"
              name="mobile"
              className="input input-bordered w-full"
              placeholder="Mobile number"
            />
          </div>

          <div>
            <label className="label">Blood Type</label>
            <select name="bloodType" className="select select-bordered w-full">
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
              <option>O+</option>
              <option>O-</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input input-bordered w-full"
              placeholder="Password"
              required
            />
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 mt-6">
          <button type="submit" className="btn bg-green-500 w-full max-w-xs rounded-full">
            Create Account
          </button>
          <button type="button" className="btn btn-outline w-full max-w-xs rounded-full">
            Already have an account? Sign In
          </button>
        </div>
      </form>
    </div>
  );
};

export default AccountPage;
