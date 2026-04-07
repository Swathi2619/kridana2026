import React, { useEffect, useState } from "react";
import { MapPin, Star, Share2, Users } from "lucide-react";

// ================= DUMMY DATA =================
const dummyData = [
  {
    id: 1,
    instituteName: "Kdasthso Sports Institute",
    location: "Marathahalli, Bangalore",
    rating: 4.5,
    image: "/gym.jpg",
  },
  {
    id: 2,
    instituteName: "Kelo Sports Institute",
    location: "Indiranagar, Bangalore",
    rating: 4.5,
    image: "/gym.jpg",
  },
];

export default function BookingsPage() {
  const [venues, setVenues] = useState([]);
  const [filteredVenues, setFilteredVenues] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showAllDates, setShowAllDates] = useState(false);
  const [dates, setDates] = useState([]);
  const [month, setMonth] = useState(new Date().getMonth());

  useEffect(() => {
    setVenues(dummyData);
    setFilteredVenues(dummyData);
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredVenues(venues);
      return;
    }

    const filtered = venues.filter((item) =>
      item.location.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredVenues(filtered);
  }, [search, venues]);
  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();

    const startDate = new Date(year, month, today.getDate());
    const endDate = new Date(year, month + 1, 0);

    let temp = [];

    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      temp.push(new Date(d));
    }

    setDates(temp);
  }, [month]);
  // ================= SLOT PAGE =================
  if (selectedVenue) {
    if (showBookingForm) {
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      
      <button
        onClick={() => setShowBookingForm(false)}
        className="mb-4 text-orange-500"
      >
        ← Back
      </button>

      <h2 className="text-xl font-semibold mb-4">Book Your Slot Now</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* LEFT FORM */}
        <div className="border-2 border-orange-400 rounded-lg p-5 bg-white">
          
          <h3 className="font-semibold mb-2">Institute Name</h3>
          <div className="border-b-2 border-orange-400 mb-3"></div>
          <div className="flex items-center text-sm text-gray-600 mb-4">
            <MapPin size={14} className="mr-1 text-orange-500" />
            {selectedVenue.location}
          </div>

          <div className="space-y-3">
            <div>
              <label>Sports</label>
              <select className="w-full border border-orange-400 rounded px-2 py-1"></select>
            </div>

            <div>
              <label>Date</label>
              <input className="w-full border border-orange-400 rounded px-2 py-1" />
            </div>

            <div>
              <label>Time</label>
              <input className="w-full border border-orange-400 rounded px-2 py-1" />
            </div>

            <div>
              <label>Duration</label>
              <div className="flex justify-between border border-orange-400 rounded px-3 py-1">
                <span>-</span>
                <span>1</span>
                <span>+</span>
              </div>
            </div>

            <div>
              <label>Court</label>
              <select className="w-full border border-orange-400 rounded px-2 py-1"></select>
            </div>
          </div>
<button
  onClick={() => setShowSuccess(true)}
  className="w-full bg-orange-500 text-white py-2 rounded mt-4"
>
  Book Now
</button>
        </div>

        {/* RIGHT CART */}
        <div className="space-y-4">
          <div className="border-2 border-orange-400 rounded-lg p-4 bg-white">
         <div className="flex justify-between items-center mb-2">
  <h3 className="font-semibold">Cart (01)</h3>

  <img
    src="/delete-icon.png"
    alt="delete"
    className="w-4 h-4 cursor-pointer"
  />
</div>

<div className="border-b-2 border-orange-400 mb-3"></div>

            <p className="font-medium">Basket Ball</p>
            <p className="text-sm text-gray-500">
              March 29th, 2026 &nbsp;&nbsp; 12:00pm - 01:00pm
            </p>

            <div className="flex justify-between mt-2 text-sm">
              <span>Price : ₹1000</span>
              <span>Advance to pay : ₹500</span>
            </div>

            <button className="w-full bg-orange-500 text-white py-2 rounded mt-3">
              Proceed to pay
            </button>
          </div>

          <div className="flex gap-2">
            <input
              placeholder="Apply coupons"
              className="flex-1 border border-orange-400 rounded px-2 py-1"
            />
            <button className="bg-orange-500 text-white px-4 rounded">
              Apply
            </button>
          </div>
        </div>
</div>

{/* ✅ SUCCESS MODAL GOES HERE */}
{showSuccess && (
  <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

    <div className="bg-white w-[90%] max-w-2xl rounded-xl p-8 relative border-2 border-orange-400">

      {/* Close */}
      <button
        onClick={() => setShowSuccess(false)}
        className="absolute top-3 right-4 text-xl"
      >
        ✕
      </button>

      {/* Tick */}
      <div className="flex justify-center mb-4">
        <div className="bg-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl">
          ✓
        </div>
      </div>

      {/* Text */}
      <div className="text-center text-gray-700">
        <p className="font-medium">
          Your Slot has been booked successfully
        </p>
        <p>March 26, 12:00 PM</p>
        <p className="mt-2">Booking ID: 12345</p>
      </div>

      {/* Button */}
      <div className="mt-6 flex justify-start">
        <button className="bg-orange-500 text-white px-6 py-2 rounded-md">
          Cancel Slot
        </button>
      </div>
    </div>
  </div>
)}

</div>
);
  
}
    return (
      
      <div className="bg-gray-100 min-h-screen p-4 md:p-6">
       <button onClick={() => setSelectedVenue(null)} className="mb-4 text-orange-500">← Back</button>  
        {/* TOP BAR (same as list) */}
        <div className="bg-white rounded-xl p-3 mb-4 shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            
            <div className="flex items-center gap-3">
              
              {/* SEARCH */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center border-2 border-orange-400 rounded-lg px-4 py-2 w-full md:w-96 bg-white">
                  <MapPin className="mr-2" size={18} />
                  <input
                    type="text"
                    placeholder="Search location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="outline-none w-full"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <span className="text-gray-500">Venues</span>
              <span className="text-orange-500 border-b-2 border-orange-500">Book Now</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-3">
            <span>Venues (300)</span>
            <span>Membership (50)</span>
            <span>Events (13)</span>
            <button className="ml-auto border px-3 py-1 rounded">All Bookings</button>
          </div>
        </div>

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h2 className="text-xl font-semibold">{selectedVenue.instituteName}</h2>
            <div className="flex items-center text-sm text-gray-600 mt-1">
              <MapPin size={14} className="mr-1 text-orange-500" />
              {selectedVenue.location}
            </div>
          </div>

          
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT */}
          <div className="lg:col-span-2 space-y-4">
            <img src={selectedVenue.image} className="w-full h-64 object-cover rounded-xl" />

            <div>
              <h3 className="font-semibold mb-2">Sports Available</h3>
              <div className="flex gap-3">
                {["Badminton", "Cricket", "Basketball"].map((s) => (
                  <div key={s} className="border rounded-lg px-3 py-2 text-xs bg-white">{s}</div>
                ))}
              </div>
            </div>

            <div className="border border-orange-500 rounded-lg p-3  bg-white">
              <h3 className="font-semibold mb-2">Amenities</h3>
              <div className="text-sm text-gray-600 flex flex-wrap gap-3">
                <span>Restrooms</span>
                <span>Parking</span>
                <span>Water Bottles</span>
              </div>
            </div>

            <div className="border  border-orange-500 rounded-lg p-3 bg-white h-32">
              <h3 className="font-semibold mb-2">About Venue</h3>
            </div>
          </div>

          {/* RIGHT */}
         
          <div className="space-y-4">
            <div className="border-2 border-orange-400 rounded-lg p-5 bg-gray-100">
             <button
  onClick={() => setShowBookingForm(true)}
  className="w-full bg-orange-500 text-white py-3 rounded-md font-semibold text-lg mb-4"
>
  Book a Slot
</button>
            <div className="flex gap-3 mb-4">
                <button className="border-2 border-orange-400 rounded-md px-6 py-2 flex items-center gap-2 bg-white text-sm">
                  <Share2 size={16} /> Share
                </button>

              <button className="border-2 border-orange-400 rounded-md px-6 py-2 flex items-center gap-2 bg-white text-sm">
  <Users size={16} /> Max Players 12
</button>
              </div>
             
              <div className="flex gap-3 mb-4">
                <select
                  onChange={(e) => setMonth(Number(e.target.value))}
                  className="border px-2 py-1 rounded"
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <option key={i} value={i}>
                      {new Date(0, i).toLocaleString("default", { month: "long" })}
                    </option>
                  ))}
                </select>

                <select className="border px-3 py-1 rounded text-sm bg-white">
                  <option>Time</option>
                </select>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {(showAllDates ? dates : dates.slice(0, 7)).map((d, i) => (
                  <div
                    key={i}
                    className="border border-orange-400 rounded-md text-center py-3 text-xs cursor-pointer bg-white hover:bg-orange-100"
                  >
                    <div>{d.toLocaleDateString("en-US", { weekday: "short" })}</div>
                    <div>{d.getDate()}</div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowAllDates(!showAllDates)}
                className="mt-5 w-3/4 mx-auto block bg-orange-500 text-white py-2 rounded-md"
              >
                {showAllDates ? "Show Less" : "View All Dates"}
              </button>
            </div>

            <div className="border-2 border-orange-400 rounded-lg bg-white">
              <h3 className="p-3 font-semibold">Location</h3>
              <iframe
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  selectedVenue.location
                )}&z=13&output=embed`}
                className="w-full h-40 rounded-b-lg"
              />
            </div>
          </div>
        </div>

       
      </div>
    );
  }

  // ================= LIST PAGE =================
  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-6">
      {/* TOP HEADER (FIX ADDED) */}
      <div className="bg-white rounded-xl p-3 mb-4 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          
          <div className="flex items-center gap-3">

            {/* SEARCH */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center border-2 border-orange-400 rounded-lg px-4 py-2 w-full md:w-96 bg-white">
                <MapPin className="mr-2" size={18} />
                <input
                  type="text"
                  placeholder="Search location..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="outline-none w-full"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-orange-500 border-b-2 border-orange-500">Venues</span>
            <span className="text-gray-600">Book Now</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 mt-3">
          <span className="font-medium">Venues (300)</span>
          <span>Membership (50)</span>
          <span>Events (13)</span>
          <button className="ml-auto border px-3 py-1 rounded">All Bookings</button>
        </div>
      </div>



      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVenues.map((item) => (
          <div key={item.id} className="bg-white rounded-xl border-2 border-orange-400 overflow-hidden">
            <img src={item.image} className="w-full h-48 object-cover" />

            <div className="p-3">
              <div className="flex justify-between">
                <h3 className="font-semibold">{item.instituteName}</h3>
                <div className="flex items-center text-sm">
                  <Star size={14} className="text-yellow-500 mr-1" />
                  {item.rating}
                </div>
              </div>

              <div className="flex items-center text-sm text-gray-500 mt-1">
                <MapPin size={14} className="mr-1 text-orange-500" />
                {item.location}
              </div>

              <div className="flex justify-between mt-3">
                <span className="text-xs bg-orange-100 px-2 py-1 rounded">Get up to 10% off</span>

                <button onClick={() => setSelectedVenue(item)} className="bg-orange-500 text-white px-3 py-1 rounded-md">Book Now</button>
              </div>
            </div> 
          </div>
        ))}
      </div>      
    </div>
  );
}