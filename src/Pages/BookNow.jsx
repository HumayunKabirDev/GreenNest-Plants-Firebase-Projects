import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";


const BookNow = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      toast.error('Please fill in all fields');
      return;
    }

    toast.success('Consultation booked successfully!');

    setFormData({ name: '', email: '' });
  };

  return (
    <div className="flex justify-center items-center py-15 bg-[#eef0e5] font-sora px-4">
      <div className="bg-white p-6 md:p-10 rounded-[10px] shadow-lg w-full max-w-md">
        <h2 className="text-2xl md:text-3xl font-marcel font-semibold text-center text-[#004700] mb-5">
          Book Consultation
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 font-medium">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full input bg-[#eef0e5]"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full input bg-[#eef0e5]"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 font-semibold text-white rounded-[5px] bg-gradient-to-r from-[#004700] to-[#3CB371] hover:opacity-90 transition-all"
          >
            Book Now
          </button>
        </form>
      </div>
      <ToastContainer/>
    </div>
  );
};

export default BookNow;

