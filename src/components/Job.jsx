import React, { useState } from "react";

const Job = (props) => {
  const data = props.details;

  let [marked, setMarked] = useState({});

  const handleMark = (id) => {
    setMarked((pre) => ({ ...pre, id: true }));
  };
  return (
    <>
      <div className="job-card mt-2 ">
        <h2
          style={{ cursor: "pointer" }}
          onClick={() => props.onHeadingClick(data.companyId)}
        >
          {" "}
          <i className="ri-building-line"></i>
          {data.companyName}
        </h2>
        <div className="d-flex flex-wrap">
          <p>
            <i className="ri-user-fill"></i> {data.firstName} {data.lastName} |{" "}
            <i className="ri-phone-fill"></i> {data.phoneNumber}
          </p>
        </div>
        <a
          href={`mailto:${data.email}`}
          className="btn-link text-primary cursor-pointer"
        >
          {data.email}
        </a>
        <p>{data.address}</p>
        <div id="job-card-btn">
          <button className="badge btn btn-warning btn-sm text-dark">
            {data.industry}
          </button>
          <button className="badge btn bg-info btn-sm text-dark">
            {data.state}
          </button>
          <button
            className={`badge marker-btn btn btn-${
              marked.id ? "primary" : "outline-light"
            } btn-sm rounded-pill`}
            onClick={() => handleMark(data.id)}
          >
            {marked.id ? "Marked" : "Mark"}
          </button>
        </div>
      </div>
    </>
  );
};

export default Job;
