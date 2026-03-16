import { FaPlus } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import Link from "next/link";

export default function AssignmentControls({
  cid,
  isFaculty,
}: {
  cid: string;
  isFaculty: boolean;
}) {
  return (
    <div id="wd-assignment-controls" className="mb-3">
      <div className="position-relative me-3" style={{ width: "300px", display: "inline-block" }}>
        <input
          id="wd-search-assignment"
          className="form-control form-control-lg"
          placeholder="Search..."
          style={{ paddingLeft: "40px" }}
        />
        <FaSearch className="position-absolute text-muted" style={{ left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "1.1rem" }} />
      </div>
      {isFaculty && (
        <div className="float-end">
          <button className="btn btn-lg btn-secondary me-2" type="button">
            <FaPlus className="position-relative me-2" style={{ bottom: "1px" }} />
            Group
          </button>
          <Link href={`/courses/${cid}/assignments/new`} className="btn btn-lg btn-danger" id="wd-new-assignment">
            <FaPlus className="position-relative me-2" style={{ bottom: "1px" }} />
            Assignment
          </Link>
        </div>
      )}
    </div>
  );
}