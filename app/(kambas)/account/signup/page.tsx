import Link from "next/link";

export default function Signup() {
  return (
    <div id="wd-signup-screen" className="container-fluid" style={{ maxWidth: "500px" }}>
      <h3 className="mb-4">Signup</h3>
      <input 
        placeholder="username" 
        className="form-control form-control-lg mb-3 wd-username" 
        type="text" 
      />
      <input 
        placeholder="password" 
        type="password" 
        className="form-control form-control-lg mb-3 wd-password" 
      />
      <input
        placeholder="verify password"
        type="password"
        className="form-control form-control-lg mb-3 wd-password-verify"
      />
      <Link href="/account/profile" className="btn btn-primary w-100 mb-2">
        Signup
      </Link>
      <Link href="/account/signin" className="d-block text-center">
        Signin
      </Link>
    </div>
  );
}
