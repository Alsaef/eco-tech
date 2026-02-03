import { HiOutlineMail, HiOutlineLockClosed } from "react-icons/hi";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="card w-full max-w-sm shadow-2xl bg-base-100">
        <div className="card-body text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Welcome Back</h2>
          
          <div className="form-control">
            <label className="label font-semibold">Email</label>
            <div className="input-group flex items-center border rounded-lg px-3 bg-base-200">
              <HiOutlineMail className="opacity-50" />
              <input type="email" placeholder="email@example.com" className="input bg-transparent w-full focus:outline-none" />
            </div>
          </div>

          <div className="form-control mt-2">
            <label className="label font-semibold">Password</label>
            <div className="input-group flex items-center border rounded-lg px-3 bg-base-200">
              <HiOutlineLockClosed className="opacity-50" />
              <input type="password" placeholder="••••••••" className="input bg-transparent w-full focus:outline-none" />
            </div>
          </div>

          <div className="mt-6">
            <button className="btn btn-primary w-full">Login</button>
          </div>
          
          <div className="divider">OR</div>
          
          <p className="text-sm">New here? <span className="text-primary cursor-pointer hover:underline">Create Account</span></p>
        </div>
      </div>
    </div>
  );
};

export default Login;