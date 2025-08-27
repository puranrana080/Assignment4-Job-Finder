import React from "react";
import { useFormik } from "formik";

const SearchBox = (props) => {
  const formik = useFormik({
    initialValues: {
      location: "",
      industry: "",
    },
    onSubmit: (values) => {
    //   console.log("Form Submitted", values);
      props.filterHandler(values)
    },
  });

  return (
    <div className="filter-form d-flex justify-content-center p-3 ">
      <form className="row g-2 bg-light p-5 rounded" onSubmit={formik.handleSubmit}>
        <div className="col-auto">
          <label htmlFor="location" className="col-form-label">
            Location
          </label>
        </div>

        <div className="col-auto">
          <input
            type="text"
            name="location"
            className="form-control"
            id="location"
            onChange={formik.handleChange}
            value={formik.values.location}
            placeholder="Enter here..."
            
          />
        </div>
        <div className="col-auto">
          <label htmlFor="industry" className="col-form-label">
            Industry
          </label>
        </div>
        <div className="col-auto">
          <input
            type="text"
            name="industry"
            className="form-control"
            id="industry"
            onChange={formik.handleChange}
            value={formik.values.industry}
            placeholder="Enter here..."
        
          />
        </div>
        <div className="col-auto">
          <button type="submit" className="btn btn-primary mb-3">
            Search
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBox;
