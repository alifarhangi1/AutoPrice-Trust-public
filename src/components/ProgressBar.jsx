import { useState, useEffect } from "react";

function ProgressBar({percent}) {
  const [progress, setProgress] = useState(0); 

  useEffect(() => {
      // Delay triggers transition
      const timeout = setTimeout(() => {
        setProgress(percent);
      }, 20);

    return () => clearTimeout(timeout);

  }, [percent]);

  return (
    <div className="progress navbar-progress-bar">
      <div
        className="progress-bar"
        role="progressbar"
        style={{ width: `${progress}vw` }} 
        aria-valuenow={progress}
        aria-valuemin="0"
        aria-valuemax="100"
      ></div>
    </div>
  );
}

export default ProgressBar;
