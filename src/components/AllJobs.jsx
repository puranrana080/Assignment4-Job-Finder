import React from "react";

import Job from "./Job";

const AllJobs = (props) => {
  return (
    <>
      {props.companies.map((job) => (
        <Job
          key={job.companyId}
          details={job}
          onHeadingClick={props.onHeadingClick}
        />
      ))}
    </>
  );
};

export default AllJobs;
