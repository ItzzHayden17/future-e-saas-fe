import React, { useEffect } from "react";
import "./Directory.css";
import { useInput } from "../../Contexts/InputContext";

const Directory = (props) => {
  const pathParts = props.path
    ? props.path.split("/").filter((part) => part !== "")
    : [];

  const buildPath = (index) => {
    return "/" + pathParts.slice(0, index + 1).join("/");
  };

  const { lastKey, keyPressId } = useInput();

  useEffect(() => {
    if (lastKey !== "Escape") {
      return;
    }

    // Keep the directory browser inside its configured root.
    if (pathParts.length <= 1) return;

    const previousPath = "/" + pathParts.slice(0, -1).join("/");
    props.setDirectory(previousPath);
  }, [keyPressId]);

  return (
    <div className="Directory">
      <p>
        <span
          style={{ cursor: "pointer", color: "black" }}
          onClick={() => props.setDirectory("/root")}
        >
          Root
        </span>
        {pathParts.slice(1).map((part, index) => (
          <span key={`${part}-${index}`}>
            {" / "}
            <span
              style={{ cursor: "pointer", color: "black" }}
              onClick={() => props.setDirectory(buildPath(index + 1))}
            >
              {part}
            </span>
          </span>
        ))}
      </p>
    </div>
  );
};

export default Directory;