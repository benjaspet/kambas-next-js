import Link from "next/link";

export default function Signin() {
  return (
    <div id="wd-signin-screen" className="container-fluid" style={{ maxWidth: "500px" }}>
      <h3 className="mb-4">Signin</h3>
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
      <Link href="/dashboard" className="btn btn-primary w-100 mb-2">
        Signin
      </Link>
      <Link href="/account/signup" id="wd-signup-link" className="d-block text-center">
        Signup
      </Link>
    </div>
  );
}
