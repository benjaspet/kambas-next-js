import Link from "next/link";
import Image from "next/image";

export default function Dashboard() {
  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title">Dashboard</h1> <hr />
      <h2 id="wd-dashboard-published">Published Courses (8)</h2> <hr />
      <div id="wd-dashboard-courses">
        <div className="wd-dashboard-course">
          <Link href="/courses/1234" className="wd-dashboard-course-link">
            <Image src="/images/reactjs.jpg" width={200} height={110} alt={""} />
            <div>
              <h5> CS1234 React JS </h5>
              <p className="wd-dashboard-course-title">
                React.js Frontend Development
              </p>
              <button> Go </button>
            </div>
          </Link>
        </div>
        <div className="wd-dashboard-course">
          <Link href="/courses/1234" className="wd-dashboard-course-link">
            <Image src="/images/vuejs.jpg" width={200} height={110} alt={""} />
            <div>
              <h5> CS1002 Vue.js </h5>
              <p className="wd-dashboard-course-title">
                Vue.js Software Development
              </p>
              <button> Go </button>
            </div>
          </Link>
        </div>
        <div className="wd-dashboard-course">
          <Link href="/courses/1234" className="wd-dashboard-course-link">
            <Image src="/images/angular.jpg" width={200} height={110} alt={""} />
            <div>
              <h5> CS1003 Angular </h5>
              <p className="wd-dashboard-course-title">
                Angular Framework Development
              </p>
              <button> Go </button>
            </div>
          </Link>
        </div>
        <div className="wd-dashboard-course">
          <Link href="/courses/1234" className="wd-dashboard-course-link">
            <Image src="/images/nodejs.jpg" width={200} height={110} alt={""} />
            <div>
              <h5> CS1004 Node.js </h5>
              <p className="wd-dashboard-course-title">
                Backend Development with Node.js
              </p>
              <button> Go </button>
            </div>
          </Link>
        </div>
        <div className="wd-dashboard-course">
          <Link href="/courses/1234" className="wd-dashboard-course-link">
            <Image src="/images/mongodb.jpg" width={200} height={110} alt={""} />
            <div>
              <h5> CS1005 MongoDB </h5>
              <p className="wd-dashboard-course-title">
                Database Management with MongoDB
              </p>
              <button> Go </button>
            </div>
          </Link>
        </div>
        <div className="wd-dashboard-course">
          <Link href="/courses/1234" className="wd-dashboard-course-link">
            <Image src="/images/python.jpg" width={200} height={110} alt={""} />
            <div>
              <h5> CS1006 Python </h5>
              <p className="wd-dashboard-course-title">
                Python Programming Fundamentals
              </p>
              <button> Go </button>
            </div>
          </Link>
        </div>
        <div className="wd-dashboard-course">
          <Link href="/courses/1234" className="wd-dashboard-course-link">
            <Image src="/images/java.jpg" width={200} height={110} alt={""} />
            <div>
              <h5> CS1007 Java </h5>
              <p className="wd-dashboard-course-title">
                Object-Oriented Programming with Java
              </p>
              <button> Go </button>
            </div>
          </Link>
        </div>
        <div className="wd-dashboard-course">
          <Link href="/courses/1234" className="wd-dashboard-course-link">
            <Image src="/images/typescript.jpg" width={200} height={110} alt={""} />
            <div>
              <h5> CS1008 TypeScript </h5>
              <p className="wd-dashboard-course-title">
                Advanced TypeScript Development
              </p>
              <button> Go </button>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
