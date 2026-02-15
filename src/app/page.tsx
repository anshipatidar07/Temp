// "use client";
// import { useRouter } from "next/navigation";
// import React, { useState, ChangeEvent, FormEvent } from "react";
// import { Check, Calendar, Users, MessageSquare, Mail } from "lucide-react";

// const Page = () => {
//   const router = useRouter();

//   // ✅ Hooks moved inside the component
//   const [formData, setFormData] = useState({
//     email: "",
     
//     phone: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);

//  // ✅ Properly type event parameter
//   const handleChange = (
//     e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   // ✅ Typed form submit handler
// const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//   e.preventDefault();
//   setLoading(true);
//   setSuccess(false);

//   try {
//     const res = await fetch("/api/sendMail", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(formData),
//     });

//     const data = await res.json();

//     if (data.success) {
//       setSuccess(true);
//       setFormData({ email: "", phone: "", message: "" });

//       // ✅ Reset button text after 3 seconds
//       setTimeout(() => {
//         setSuccess(false);
//       }, 3000);
//     } else {
//       alert("Failed to send message.");
//     }
//   } catch (err) {
//     console.error(err);
//     alert("Failed to send message.");
//   } finally {
//     setLoading(false);
//   }
// };


//   const handleSignIn = () => {
//     router.push("/home");
//   };

//   return (
//     <div className="min-h-screen">
//       {/* Header */}
//      <header className="bg-white shadow-sm border-b sticky top-0 z-50">

//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-16">
//             <div className="flex items-center">
//               <span className="text-2xl font-bold text-gray-900">WedWorks</span>
//             </div>
//             <div className="flex items-center space-x-4">
//               <button
//                 onClick={handleSignIn}
//                 className="bg-p hover:bg-pink-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
//                 style={{ backgroundColor: "#ec4899" }}
//               >
//                 Sign In
//               </button>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Hero Section */}
//       <section className="relative min-h-screen flex items-center">
//         {/* Background Image */}
//         <div
//           aria-hidden
//           className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
//           style={{
//             backgroundImage: `url('/cover_page_bg.webp')`,
//           }}
//         ></div>

//         {/* Dark Overlay */}
//         <div className="absolute inset-0 bg-black/20 z-10"></div>

//         {/* Content */}
//         <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
//             Manage My Event
//           </h1>
//           <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
//             {/* FIX 2: Replaced the unescaped apostrophe to fix the build error. */}
//             Simplify Every Celebration
//           </p>
//           <button
//             className="bg-custom-pink hover:bg-pink-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200"
//             style={{ backgroundColor: "#ec4899" }}
//             onClick={handleSignIn}
//           >
//             Create Your First Event for Free
//           </button>
//         </div>
//       </section>

//       {/* Event Management Features */}
//       <section className="py-20 bg-custom-grey">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h1 className="text-4xl font-bold text-gray-900 text-center mb-4">
//             Event Management Features
//           </h1>
//           <p className="text-lg text-gray-600 text-center mb-16 max-w-3xl mx-auto">
//             Our platform offers a comprehensive suite of tools to help you
//             manage your dream event with ease.
//           </p>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {/* Guest Management */}
//             <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
//               <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
//                 <Users className="w-6 h-6 text-gray-700" />
//               </div>
//               <h2 className="text-xl font-semibold text-gray-900 mb-3">
//                 Guest Management
//               </h2>
//               <p className="text-gray-600">
//                 Manage your guest list and RSVPs effortlessly.
//               </p>
//             </div>

//             {/* Room Allocation */}
//             <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
//               <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
//                 <Calendar className="w-6 h-6 text-gray-700" />
//               </div>
//               <h2 className="text-xl font-semibold text-gray-900 mb-3">
//                 Room Allocation
//               </h2>
//               <p className="text-gray-600">
//                 Efficiently manage room assignments for guests.
//               </p>
//             </div>

//             {/* Travel Management */}
//             <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
//               <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
//                 <Mail className="w-6 h-6 text-gray-700" />
//               </div>
//               <h2 className="text-xl font-semibold text-gray-900 mb-3">
//                 Travel Management
//               </h2>
//               <p className="text-gray-600">
//                 Hassle-free guest pick-up and drop-off management
//               </p>
//             </div>

//             {/* SMS Communication */}
//             <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
//               <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
//                 <MessageSquare className="w-6 h-6 text-gray-700" />
//               </div>
//               <h2 className="text-xl font-semibold text-gray-900 mb-3">
//                 SMS Communication
//               </h2>
//               <p className="text-gray-600">
//                 Communicate with guests via SMS and Whatsapp for updates and
//                 reminders.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Pricing Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//   <h1 className="text-4xl font-bold text-gray-900 text-center mb-16">
//     Pricing
//   </h1>

//   {/* Center wrapper */}
//   <div className="flex justify-center items-center">
//     {/* All-Inclusive Plan */}
//     <div className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow w-full max-w-sm">
//       <h3 className="text-lg font-semibold text-gray-900 mb-2">
//         All-Inclusive Plan
//       </h3>
//       <div className="mb-4">
//         <span className="text-4xl font-bold text-gray-900">Rs 299</span>
//         <span className="text-gray-600"> per month</span>
//       </div>

//       <button  onClick={handleSignIn} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium mb-2 transition-colors">
//         Start Your 7-Day Free Trial
//       </button>
//       <p className="text-sm text-gray-500 mb-6 text-center">
//         No credit card required
//       </p>

//       <ul className="space-y-3 text-gray-700 mb-6">
//         <li className="flex items-center">
//           <Check className="w-5 h-5 text-blue-500 mr-3" />
//           7-Day Free Trial
//         </li>
//         <li className="flex items-center">
//           <Check className="w-5 h-5 text-blue-500 mr-3" />
//           Room Allocation
//         </li>
//         <li className="flex items-center">
//           <Check className="w-5 h-5 text-blue-500 mr-3" />
//           Guest Management
//         </li>
//         <li className="flex items-center">
//           <Check className="w-5 h-5 text-blue-500 mr-3" />
//           Access to Reports
//         </li>
//         <li className="flex items-center">
//           <Check className="w-5 h-5 text-blue-500 mr-3" />
//           Timely Reminders
//         </li>
//         <li className="flex items-center">
//           <Check className="w-5 h-5 text-blue-500 mr-3" />
//           Pickup and Drop Management
//         </li>
//       </ul>

//       <div className="border-t pt-4">
//         <p className="text-sm font-medium text-gray-900 mb-2">
//           Optional Add-on: Guest Messaging
//         </p>
//         <div className="space-y-1 text-sm text-gray-700">
//           <p>
//             <span className="text-blue-600 font-medium cursor-pointer hover:underline">
//               SMS Charge
//             </span>{" "}
//             — Rs 15 per user
//           </p>
//           <p>
//             <span className="text-blue-600 font-medium cursor-pointer hover:underline">
//               WhatsApp Charge
//             </span>{" "}
//             — Rs 12 per user
//           </p>
//         </div>
//       </div>
//     </div>
//   </div>
// </div>

//       </section>

//       {/* About Us Section */}
//       <section className="py-20 bg-custom-grey">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h1 className="text-4xl font-bold text-gray-900 text-center mb-8">
//             About Us
//           </h1>
//           <p className="text-lg text-gray-700 text-center leading-relaxed">
//             We are a team of passionate event planners and technology experts
//             dedicated to making your special day unforgettable. Our platform is
//             designed to simplify the planning process, allowing you to focus on
//             what truly matters - celebrating your love with family and friends.
//           </p>
//         </div>
//       </section>

      
//      {/* Contact Section */}
// <section className="py-20 bg-white">
//   <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
//     <h1 className="text-4xl font-bold text-gray-900 text-center mb-12">
//       Request a demo
//     </h1>

//     <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border">
//       {/* Work Email */}
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">
//           Work Email <span className="text-pink-600">*</span>
//         </label>
//         <input
//           name="email"
//           type="email"
//           value={formData.email}
//           onChange={handleChange}
//           placeholder="Your business email"
//           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-colors"
//           required
//         />
//       </div>


//       {/* Phone Number */}
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">
//           Phone Number <span className="text-pink-600">*</span>
//         </label>
//         <input
//           name="phone"
//           type="tel"
//           value={formData.phone}
//           onChange={handleChange}
//           placeholder="Phone Number"
//           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-colors"
//           required
//         />
//       </div>

//       {/* Anything Else */}
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">
//           Anything Else?
//         </label>
//         <textarea
//           name="message"
//           value={formData.message}
//           onChange={handleChange}
//           rows={4} 
//           placeholder="Tell us more about your project, needs and timeline"
//           className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-colors"
//         ></textarea>
//       </div>

//       <button
//         type="submit"
//         disabled={loading}
//         className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors duration-200"
//       >
//         {loading ? "Sending..." : success ? "Sent" : "Submit"}
//       </button>
//     </form>
//   </div>
// </section>
//     </div>
//   );
// };

// export default Page;

"use client";
import { useRouter } from "next/navigation";
import React, { useState, ChangeEvent, FormEvent } from "react";
import { Check, Calendar, Users, MessageSquare, Mail } from "lucide-react";
import Image from "next/image"; // Added Image import

const Page = () => {
  const router = useRouter();
  
  // Your Logo URL
  const LOGO_URL = "https://wedworks.s3.us-east-1.amazonaws.com/Logo/Logo.png";

  // ✅ Hooks moved inside the component
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // ✅ Properly type event parameter
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ✅ Typed form submit handler
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("/api/sendMail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setSuccess(true);
        setFormData({ email: "", phone: "", message: "" });

        // ✅ Reset button text after 3 seconds
        setTimeout(() => {
          setSuccess(false);
        }, 3000);
      } else {
        alert("Failed to send message.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = () => {
    router.push("/home"); // Adjust path if your login page is at /login vs /home
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo and Brand Name */}
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10">
                <Image 
                  src={LOGO_URL}
                  alt="WedWorks Logo"
                  fill
                  className="object-contain"
                  priority 
                />
              </div>
              <span className="text-2xl font-bold text-gray-900">WedWorks</span>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={handleSignIn}
                className="bg-p hover:bg-pink-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                style={{ backgroundColor: "#ec4899" }}
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div
          aria-hidden
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/cover_page_bg.webp')`,
          }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20 z-10"></div>

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Manage My Event
          </h1>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Simplify Every Celebration
          </p>
          <button
            className="bg-custom-pink hover:bg-pink-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200"
            style={{ backgroundColor: "#ec4899" }}
            onClick={handleSignIn}
          >
            Create Your First Event for Free
          </button>
        </div>
      </section>

      {/* Event Management Features */}
      <section className="py-20 bg-custom-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-4">
            Event Management Features
          </h1>
          <p className="text-lg text-gray-600 text-center mb-16 max-w-3xl mx-auto">
            Our platform offers a comprehensive suite of tools to help you
            manage your dream event with ease.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Guest Management */}
            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-gray-700" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Guest Management
              </h2>
              <p className="text-gray-600">
                Manage your guest list and RSVPs effortlessly.
              </p>
            </div>

            {/* Room Allocation */}
            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <Calendar className="w-6 h-6 text-gray-700" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Room Allocation
              </h2>
              <p className="text-gray-600">
                Efficiently manage room assignments for guests.
              </p>
            </div>

            {/* Travel Management */}
            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <Mail className="w-6 h-6 text-gray-700" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Travel Management
              </h2>
              <p className="text-gray-600">
                Hassle-free guest pick-up and drop-off management
              </p>
            </div>

            {/* SMS Communication */}
            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <MessageSquare className="w-6 h-6 text-gray-700" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                SMS Communication
              </h2>
              <p className="text-gray-600">
                Communicate with guests via SMS and Whatsapp for updates and
                reminders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-16">
            Pricing
          </h1>

          {/* Center wrapper */}
          <div className="flex justify-center items-center">
            {/* All-Inclusive Plan */}
            <div className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow w-full max-w-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                All-Inclusive Plan
              </h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-gray-900">Rs 299</span>
                <span className="text-gray-600"> per month</span>
              </div>

              <button
                onClick={handleSignIn}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium mb-2 transition-colors"
              >
                Start Your 7-Day Free Trial
              </button>
              <p className="text-sm text-gray-500 mb-6 text-center">
                No credit card required
              </p>

              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-blue-500 mr-3" />
                  7-Day Free Trial
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-blue-500 mr-3" />
                  Room Allocation
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-blue-500 mr-3" />
                  Guest Management
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-blue-500 mr-3" />
                  Access to Reports
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-blue-500 mr-3" />
                  Timely Reminders
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-blue-500 mr-3" />
                  Pickup and Drop Management
                </li>
              </ul>

              <div className="border-t pt-4">
                <p className="text-sm font-medium text-gray-900 mb-2">
                  Optional Add-on: Guest Messaging
                </p>
                <div className="space-y-1 text-sm text-gray-700">
                  <p>
                    <span className="text-blue-600 font-medium cursor-pointer hover:underline">
                      SMS Charge
                    </span>{" "}
                    — Rs 15 per user
                  </p>
                  <p>
                    <span className="text-blue-600 font-medium cursor-pointer hover:underline">
                      WhatsApp Charge
                    </span>{" "}
                    — Rs 12 per user
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-custom-grey">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-8">
            About Us
          </h1>
          <p className="text-lg text-gray-700 text-center leading-relaxed">
            We are a team of passionate event planners and technology experts
            dedicated to making your special day unforgettable. Our platform is
            designed to simplify the planning process, allowing you to focus on
            what truly matters - celebrating your love with family and friends.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-12">
            Request a demo
          </h1>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border"
          >
            {/* Work Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Work Email <span className="text-pink-600">*</span>
              </label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your business email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-colors"
                required
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number <span className="text-pink-600">*</span>
              </label>
              <input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-colors"
                required
              />
            </div>

            {/* Anything Else */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Anything Else?
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Tell us more about your project, needs and timeline"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-colors"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors duration-200"
            >
              {loading ? "Sending..." : success ? "Sent" : "Submit"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Page;