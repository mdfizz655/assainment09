"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { api, authApi } from "@/lib/axios";
import { toast } from "react-hot-toast";

export default function UpdateCarPage() {
  const { id } = useParams();
  const { data: session } = useSession();
  const router = useRouter();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get(`/cars/${id}`).then((res) => setCar(res.data)).catch(console.error);
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    const updatedData = {
      name: e.target.name.value,
      dailyPrice: parseFloat(e.target.price.value),
      type: e.target.type.value,
      location: e.target.location.value,
      description: e.target.desc.value,
      image: e.target.image.value,
    };

    try {
      const res = await authApi(session.accessToken).put(`/cars/${id}`, updatedData);
      if (res.data.modifiedCount > 0 || res.data.matchedCount > 0) {
        toast.success("Car updated successfully!");
        router.push("/my-added-cars");
      }
    } catch {
      toast.error("Update failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!car)
    return (
      <div className="flex justify-center py-24">
        <div className="spinner" />
      </div>
    );

  const inputClass = "w-full p-3 text-sm border border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-50 transition-all";
  const labelClass = "text-xs font-bold text-gray-500 uppercase tracking-wide mb-1 block";

  return (
    <div className="py-10 max-w-2xl mx-auto px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-1">Update Vehicle</h1>
        <p className="text-gray-500 text-sm">Edit your car listing details</p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <form onSubmit={handleUpdate} className="space-y-5">
          <div>
            <label className={labelClass}>Car Name</label>
            <input type="text" name="name" defaultValue={car.name} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Price Per Day ($)</label>
            <input type="number" name="price" defaultValue={car.dailyPrice} required min="1" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Car Type</label>
            <select name="type" defaultValue={car.type} className={inputClass}>
              <option>SUV</option>
              <option>Sedan</option>
              <option>Hatchback</option>
              <option>Luxury</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input type="text" name="location" defaultValue={car.location} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Image URL</label>
            <input type="url" name="image" defaultValue={car.image} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Description</label>
            <textarea
              name="desc"
              defaultValue={car.description}
              rows="4"
              className={`${inputClass} resize-none`}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold text-sm hover:bg-gray-200 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
