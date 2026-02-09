import { RxCross2 } from "react-icons/rx";
import { BiCalendar } from "react-icons/bi";

export default function AssignmentEditor() {
  return (
    <div id="wd-assignments-editor" className="container-fluid">
      <div className="mb-4">
        <label htmlFor="wd-name" className="form-label fs-5">
          Assignment Name
        </label>
        <input 
          id="wd-name" 
          className="form-control form-control-lg" 
          value="A1" 
        />
      </div>

      <div className="mb-4">
        <div 
          id="wd-description" 
          className="border rounded p-3 bg-light fs-5" 
          contentEditable={true}
          suppressContentEditableWarning={true}
        >
          <p>
            The assignment is <a href="#" className="text-danger text-decoration-none">available online</a>.
          </p>
          <p>
            Submit a link to the landing page of your Web application running on Netlify.
          </p>
          <p>
            The landing page should include the following:
          </p>
          <ul>
            <li>Your full name and section</li>
            <li>Links to each of the lab assignments</li>
            <li>Link to the Kanbas application</li>
            <li>Links to all relevant source code repositories</li>
          </ul>
          <p>
            The Kanbas application should include a link to navigate back to the landing page.
          </p>
        </div>
      </div>

      <div className="mb-3 row">
        <label htmlFor="wd-points" className="col-sm-3 col-form-label text-end fw-bold fs-6">
          Points
        </label>
        <div className="col-sm-9">
          <input 
            id="wd-points" 
            type="number" 
            className="form-control form-control-lg" 
            value={100} 
          />
        </div>
      </div>

      <div className="mb-3 row">
        <label htmlFor="wd-group" className="col-sm-3 col-form-label text-end fw-bold fs-6">
          Assignment Group
        </label>
        <div className="col-sm-9">
          <select id="wd-group" className="form-select form-select-lg">
            <option value="ASSIGNMENTS">ASSIGNMENTS</option>
          </select>
        </div>
      </div>

      <div className="mb-3 row">
        <label htmlFor="wd-display-grade-as" className="col-sm-3 col-form-label text-end fw-bold fs-6">
          Display Grade as
        </label>
        <div className="col-sm-9">
          <select id="wd-display-grade-as" className="form-select form-select-lg">
            <option value="PERCENTAGE">Percentage</option>
          </select>
        </div>
      </div>

      <div className="mb-3 row">
        <label className="col-sm-3 col-form-label text-end fw-bold fs-6">
          Submission Type
        </label>
        <div className="col-sm-9">
          <div className="border rounded p-3">
            <select id="wd-submission-type" className="form-select form-select-lg mb-3">
              <option value="ONLINE">Online</option>
            </select>

            <div className="mb-3">
              <strong className="fs-5">Online Entry Options</strong>
            </div>

            <div className="form-check mb-2">
              <input
                type="checkbox"
                className="form-check-input"
                id="wd-text-entry"
              />
              <label className="form-check-label fs-5" htmlFor="wd-text-entry">
                Text Entry
              </label>
            </div>

            <div className="form-check mb-2">
              <input
                type="checkbox"
                className="form-check-input"
                id="wd-website-url"
                defaultChecked
              />
              <label className="form-check-label fs-5" htmlFor="wd-website-url">
                Website URL
              </label>
            </div>

            <div className="form-check mb-2">
              <input
                type="checkbox"
                className="form-check-input"
                id="wd-media-recordings"
              />
              <label className="form-check-label fs-5" htmlFor="wd-media-recordings">
                Media Recordings
              </label>
            </div>

            <div className="form-check mb-2">
              <input
                type="checkbox"
                className="form-check-input"
                id="wd-student-annotation"
              />
              <label className="form-check-label fs-5" htmlFor="wd-student-annotation">
                Student Annotation
              </label>
            </div>

            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="wd-file-upload"
              />
              <label className="form-check-label fs-5" htmlFor="wd-file-upload">
                File Uploads
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-3 row">
        <label className="col-sm-3 col-form-label text-end fw-bold fs-6">
          Assign
        </label>
        <div className="col-sm-9">
          <div className="border rounded p-3">
            <div className="mb-3">
              <label htmlFor="wd-assign-to" className="form-label fw-bold fs-6">
                Assign to
              </label>
              <div className="input-group input-group-lg">
                <input 
                  id="wd-assign-to" 
                  className="form-control" 
                  value="Everyone" 
                />
                <span className="input-group-text bg-white">
                  <RxCross2 />
                </span>
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="wd-due-date" className="form-label fw-bold fs-6">
                Due
              </label>
              <div className="input-group input-group-lg">
                <input
                  type="text"
                  id="wd-due-date"
                  className="form-control"
                  value="May 13, 2024 11:59 PM"
                />
                <span className="input-group-text">
                  <BiCalendar />
                </span>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="wd-available-from" className="form-label fw-bold fs-6">
                  Available from
                </label>
                <div className="input-group input-group-lg">
                  <input
                    type="text"
                    id="wd-available-from"
                    className="form-control"
                    value="May 6, 2024 12:00 AM"
                  />
                  <span className="input-group-text">
                    <BiCalendar />
                  </span>
                </div>
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="wd-available-until" className="form-label fw-bold fs-6">
                  Until
                </label>
                <div className="input-group input-group-lg">
                  <input
                    type="text"
                    id="wd-available-until"
                    className="form-control"
                    value="May 20, 2024 11:59 PM"
                  />
                  <span className="input-group-text">
                    <BiCalendar />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr />

      <div className="d-flex justify-content-end gap-2">
        <button className="btn btn-lg btn-secondary">Cancel</button>
        <button className="btn btn-lg btn-danger">Save</button>
      </div>
    </div>
  );
}
