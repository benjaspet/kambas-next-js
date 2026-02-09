import Link from "next/link";

export default function Profile() {
  return (
    <div id="wd-profile-screen" className="container-fluid" style={{ maxWidth: "600px" }}>
      <h3 className="mb-4">Profile</h3>
      <input
        defaultValue="alice"
        placeholder="username"
        className="form-control form-control-lg mb-3 wd-username"
        type="text"
      />
      <input
        defaultValue="123"
        placeholder="password"
        type="password"
        className="form-control form-control-lg mb-3 wd-password"
      />
      <input 
        defaultValue="Alice" 
        placeholder="First Name" 
        type="text" 
        id="wd-firstname" 
        className="form-control form-control-lg mb-3"
      />
      <input
        defaultValue="Wonderland"
        placeholder="Last Name"
        id="wd-lastname"
        type="text"
        className="form-control form-control-lg mb-3"
      />
      <input 
        defaultValue="2000-01-01" 
        type="date" 
        id="wd-dob" 
        className="form-control form-control-lg mb-3"
      />
      <input 
        defaultValue="alice@wonderland.com" 
        type="email" 
        id="wd-email" 
        className="form-control form-control-lg mb-3"
      />
      <select 
        defaultValue="FACULTY" 
        id="wd-role" 
        className="form-select form-select-lg mb-3"
      >
        <option value="USER">User</option>
        <option value="ADMIN">Admin</option>
        <option value="FACULTY">Faculty</option>
        <option value="STUDENT">Student</option>
      </select>
      <Link href="/account/signin" className="btn btn-danger w-100">
        Signout
      </Link>
    </div>
  );
}
