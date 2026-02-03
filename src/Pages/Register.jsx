import { HiOutlineUser, HiOutlineMail, HiOutlineLockClosed } from "react-icons/hi";

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-10">
      <div className="card w-full max-w-md shadow-2xl bg-base-100">
        <div className="card-body">
          <h2 className="text-3xl font-bold text-center text-secondary mb-2">Join Us</h2>
          <p className="text-center text-sm opacity-60 mb-6">Create your account to start shopping.</p>

          <div className="grid grid-cols-1 gap-4">
            <div className="form-control">
              <label className="label font-semibold">Full Name</label>
              <input type="text" placeholder="John Doe" className="input input-bordered focus:input-secondary" />
            </div>

            <div className="form-control">
              <label className="label font-semibold">Email</label>
              <input type="email" placeholder="john@example.com" className="input input-bordered focus:input-secondary" />
            </div>

            <div className="form-control">
              <label className="label font-semibold">Password</label>
              <input type="password" placeholder="Create password" className="input input-bordered focus:input-secondary" />
            </div>
          </div>

          <div className="mt-8">
            <button className="btn btn-secondary w-full">Register Now</button>
          </div>

          <p className="text-center text-sm mt-4">
            Already have an account? <span className="text-secondary font-bold cursor-pointer underline">Login here</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;