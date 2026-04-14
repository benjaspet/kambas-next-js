"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ModulesControls from "./ModuleControls";
import LessonControlButtons from "./LessonControlButtons";
import ModuleControlButtons from "./ModuleControlButtons";
import { BsGripVertical } from "react-icons/bs";
import { FormControl, ListGroup, ListGroupItem } from "react-bootstrap";
import "./styles.css";
import { editModule, updateModule, setModules }
  from "./reducer";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store";
import * as client from "../../client";

export default function Modules() {
  const { cid } = useParams();
  const courseId = Array.isArray(cid) ? cid[0] : cid;
  const [moduleName, setModuleName] = useState("");
  const { modules } = useSelector((state: RootState) => state.modulesReducer);
  const { currentUser } = useSelector((state: RootState) => state.accountReducer);
  const currentUserRole = (currentUser as { role?: string } | null)?.role;
  const canManageModules = currentUserRole === "FACULTY" || currentUserRole === "ADMIN";
  const dispatch = useDispatch();
  const onUpdateModule = async (module: any) => {
    if (!canManageModules) return;
    if (!courseId) return;
    await client.updateModule(courseId, module);
    await fetchModules();
  };
  const fetchModules = async () => {
    if (!courseId) {
      dispatch(setModules([]));
      return;
    }
    const modules = await client.findModulesForCourse(courseId);
    dispatch(setModules(modules));
  };
  useEffect(() => {
    void fetchModules();
  }, [courseId]);
  const onCreateModuleForCourse = async () => {
    if (!canManageModules) return;
    if (!courseId) return;
    const newModule = { name: moduleName, course: courseId };
    await client.createModuleForCourse(courseId, newModule);
    setModuleName("");
    await fetchModules();
  };
  const onRemoveModule = async (moduleId: string) => {
    if (!canManageModules) return;
    if (!courseId) return;
    await client.deleteModule(courseId, moduleId);
    await fetchModules();
  };

  return (
    <div>
      {canManageModules && (
        <ModulesControls
          setModuleName={setModuleName}
          moduleName={moduleName}
          addModule={onCreateModuleForCourse}
        />
      )}
      <br />
      <br />
      <br />
      <br />
      <ListGroup id="wd-modules" className="rounded-0">
        {modules
          .map((module: any) => (
            <ListGroupItem
              key={module._id}
              className="wd-module p-0 mb-5 fs-5 border-gray"
            >
              <div className="wd-title p-3 ps-2 bg-secondary">
                <BsGripVertical className="me-2 fs-3" />
                {(!module.editing || !canManageModules) && module.name}
                {module.editing && canManageModules && (
                  <FormControl
                    className="w-50 d-inline-block"
                    onChange={(e) =>
                      dispatch(
                        updateModule({ ...module, name: e.target.value })
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const updatedName = (e.currentTarget as HTMLInputElement).value;
                        void onUpdateModule({ ...module, name: updatedName, editing: false });
                      }
                    }}
                    defaultValue={module.name}
                  />
                )}

                {canManageModules && (
                  <ModuleControlButtons
                    moduleId={module._id}
                    deleteModule={(moduleId) => onRemoveModule(moduleId)}
                    editModule={(moduleId) => dispatch(editModule(moduleId))}
                  />
                )}
              </div>
              {module.lessons && (
                <ListGroup className="wd-lessons rounded-0">
                  {module.lessons.map((lesson: any) => (
                    <ListGroupItem
                      key={lesson._id}
                      className="wd-lesson p-3 ps-1"
                    >
                      <BsGripVertical className="me-2 fs-3" />
                      {lesson.name}
                      <LessonControlButtons />
                    </ListGroupItem>
                  ))}
                </ListGroup>
              )}
            </ListGroupItem>
          ))}
      </ListGroup>
    </div>
  );
}
