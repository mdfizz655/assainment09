"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { authApi } from "@/lib/axios";
import { FaCalendarAlt, FaCar } from "react-icons/fa";

export default function MyBookingsPage() {
  const { data: session } = useSession();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.email) {
      authApi(session.accessToken)
        .get(`/my-bookings/${session.user.email}`)
        .then((res) => { setBookings(res.data); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [session]);

  if (loading)
    return (
      <div className="flex justify-center py-24">
        <div className="spinner" />
      </div>
    );

  return (
    <div className="py-10 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-1">
          My Bookings{" "}
          <span className="text-blue-600">({bookings.length})</span>
        </h1>
        <p className="text-gray-500 text-sm">All your car rentals in one place</p>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <div className="text-5xl mb-4">📋</div>
          <p className="text-lg font-bold text-gray-600 mb-2">No bookings yet</p>
          <p className="text-gray-400 text-sm">Browse our fleet and book your first ride!</p>
          <a
            href="/cars"
            className="inline-block mt-5 bg-blue-600 text-white text-sm px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
          >
            Explore Cars
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white p-0 rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all"
            >
              <div className="relative w-full h-44 bg-gray-100">
                <Image src={booking.image} alt={booking.carName} fill className="object-cover" />
                <div className="absolute top-3 right-3">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    booking.status === "Confirmed"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}>
                    {booking.status}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-base font-bold text-gray-900 mb-3">{booking.carName}</h3>

                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-blue-500 text-xs shrink-0" />
                    <span>Booked on {booking.bookingDate}</span>
                  </div>
                  {booking.driverNeeded === "Yes" && (
                    <div className="flex items-center gap-2">
                      <FaCar className="text-orange-400 text-xs shrink-0" />
                      <span className="text-orange-500 font-medium">Driver included</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50">
                  <span className="text-lg font-extrabold text-blue-600">${booking.price}/day</span>
                </div>

                {booking.specialNote && (
                  <p className="text-xs text-gray-400 mt-2 italic bg-gray-50 p-2 rounded-lg">
                    "{booking.specialNote}"
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
