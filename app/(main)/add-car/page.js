"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/axios";
import { toast } from "react-hot-toast";
import { useState } from "react";

export default function AddCarPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleAddCar = async (e) => {
    e.preventDefault();
    setLoading(true);
    const form = e.target;

    const carData = {
      name: form.name.value,
      dailyPrice: parseFloat(form.price.value),
      type: form.type.value,
      image: form.image.value,
      capacity: parseInt(form.capacity.value),
      location: form.location.value,
      description: form.desc.value,
      availability: "Available",
      ownerEmail: session?.user?.email,
      booking_count: 0,
    };

    try {
      const res = await authApi(session.accessToken).post("/cars", carData);
      if (res.data.insertedId) {
        toast.success("Car listed successfully!");
        router.push("/my-added-cars");
      }
    } catch {
      toast.error("Failed to add car. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-10 max-w-3xl mx-auto px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-1">List a New Car</h1>
        <p className="text-gray-500 text-sm">Fill in the details to add your car to the fleet</p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <form onSubmit={handleAddCar} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Car Model *</label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Toyota Camry 2023"
              required
              className="p-3 text-sm border border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-50 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Price Per Day ($) *</label>
            <input
              type="number"
              name="price"
              placeholder="e.g. 75"
              required
              min="1"
              className="p-3 text-sm border border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-50 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Car Type *</label>
            <select name="type" className="p-3 text-sm border border-gray-200 rounded-xl outline-none focus:border-blue-500 transition-all">
              <option>SUV</option>
              <option>Sedan</option>
              <option>Hatchback</option>
              <option>Luxury</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Seat Capacity *</label>
            <input
              type="number"
              name="capacity"
              placeholder="e.g. 5"
              required
              min="1"
              max="20"
              className="p-3 text-sm border border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-50 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Location *</label>
            <input
              type="text"
              name="location"
              placeholder="e.g. New York, USA"
              required
              className="p-3 text-sm border border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-50 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Image URL *</label>
            <input
              type="url"
              name="image"
              placeholder="https://example.com/car.jpg"
              required
              className="p-3 text-sm border border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-50 transition-all"
            />
          </div>

          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Description</label>
            <textarea
              name="desc"
              placeholder="Describe your car — features, condition, rules..."
              rows="4"
              className="p-3 text-sm border border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-50 transition-all resize-none"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
            >
              {loading ? "Listing..." : "List Your Car"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
