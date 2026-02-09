import { BiImport } from "react-icons/bi";
import { FaCheckCircle, FaHome } from "react-icons/fa";
import { IoIosNotifications } from "react-icons/io";
import { LiaFileImportSolid } from "react-icons/lia";
import { MdDoNotDisturbAlt } from "react-icons/md";
import { RiBarChart2Fill } from "react-icons/ri";
import { VscMegaphone } from "react-icons/vsc";

export default function CourseStatus() {
  return (
    <div style={{ width: "300px" }} id="wd-course-status">
      <h2>Course Status</h2>
      <div className="d-flex">
        <div className="pe-1 w-50">
          <button className="w-100 btn-lg text-nowrap btn btn-secondary">
            <MdDoNotDisturbAlt className="fs-5 me-2" />
            Unpublish
          </button>
        </div>
        <div className="w-50">
          <button className="btn-success w-100 btn btn-lg">
            <FaCheckCircle className="fs-5 me-2" />
            Publish
          </button>
        </div>
      </div>
      <br />
      <button className="text-start btn-secondary mt-1 btn-lg w-100 btn">
        <BiImport className="fs-5 me-2" />
        Import Existing Content
      </button>
      <button className="w-100 text-start btn-lg btn btn-secondary mt-1">
        <LiaFileImportSolid className="fs-5 me-2" />
        Import from Commons
      </button>
      <button className="btn-secondary btn btn-lg text-start w-100 mt-1">
        <FaHome className="fs-5 me-2" />
        Choose Home Page
      </button>
      <button className="mt-1 btn btn-secondary text-start btn-lg w-100">
        <RiBarChart2Fill className="fs-5 me-2" />
        View Course Screen
      </button>
      <button className="btn-lg w-100 btn-secondary text-start btn mt-1">
        <VscMegaphone className="fs-5 me-2" />
        New Announcement
      </button>
      <button className="text-start btn-lg mt-1 w-100 btn btn-secondary">
        <RiBarChart2Fill className="me-2 fs-5" />
        New Analytics
      </button>
      <button className="btn-secondary btn-lg w-100 btn text-start mt-1">
        <IoIosNotifications className="me-2 fs-5" />
        View Course Notifications
      </button>
    </div>
  );
}
