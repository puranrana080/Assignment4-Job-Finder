import React, { useState } from "react";
import AllJobs from "./components/AllJobs";
import MapView from "../src/components/MapView";
import companies from "../companies.json";
import SearchBox from "../src/components/SearchBox";

const DummyComp = [
  {
    companyId: "comp-001",
    email: "jobs@bondibeachsurf.com.au",
    state: "NSW",
    firstName: "Jack",
    lastName: "Thompson",
    phoneNumber: "+61-2-9365-4421",
    companyName: "Bondi Beach Surf Co",
    address: "178 Campbell Parade, Bondi Beach NSW 2026",
    latitude: -33.8915,
    longitude: 151.2767,
    industry: "Retail & Tourism",
  },
  {
    companyId: "comp-002",
    email: "hr@sydneyharbourcafe.com.au",
    state: "NSW",
    firstName: "Emma",
    lastName: "Williams",
    phoneNumber: "+61-2-9251-5522",
    companyName: "Sydney Harbour Cafe",
    address: "Circular Quay W, The Rocks NSW 2000",
    latitude: -33.8568,
    longitude: 151.2153,
    industry: "Hospitality",
  },
  {
    companyId: "comp-003",
    email: "recruitment@melbournecityhostel.com.au",
    state: "VIC",
    firstName: "Michael",
    lastName: "Chen",
    phoneNumber: "+61-3-9639-3333",
    companyName: "Melbourne City Backpackers",
    address: "197 Flinders Lane, Melbourne VIC 3000",
    latitude: -37.8163,
    longitude: 144.9652,
    industry: "Hospitality",
  },
  {
    companyId: "comp-004",
    email: "jobs@greatoceanadventures.com.au",
    state: "VIC",
    firstName: "Sarah",
    lastName: "O'Brien",
    phoneNumber: "+61-3-5237-6529",
    companyName: "Great Ocean Road Adventures",
    address: "15 Mountjoy Parade, Lorne VIC 3232",
    latitude: -38.5456,
    longitude: 143.9749,
    industry: "Tourism",
  },
  {
    companyId: "comp-005",
    email: "careers@brisbanefarmers.com.au",
    state: "QLD",
    firstName: "David",
    lastName: "Anderson",
    phoneNumber: "+61-7-3844-2200",
    companyName: "Brisbane Valley Farms",
    address: "45 Glenwood Dr, Bundaberg QLD 4670",
    latitude: -24.8661,
    longitude: 152.3489,
    industry: "Agriculture",
  },
];

const App = () => {
  const [comp, setComp] = useState(companies);
  const [mapData, setMapData] = useState(comp);

  const handleFilter = (values) => {
    const { location, industry } = values;

    let filtered = companies.filter((c) => {
      const locMatch =
        !location || c.state.toLowerCase().includes(location.toLowerCase());
      const indMatch =
        !industry || c.industry.toLowerCase().includes(industry.toLowerCase());
      return locMatch && indMatch;
    });

    setComp(filtered);
    setMapData(filtered);
  };
  const handleOneCompLocation = (id) => {
    let company = comp.find((c) => c.companyId === id);
    const newMapData = [
      {
        latitude: company.latitude,
        longitude: company.longitude,
        companyName: company.companyName,
      },
    ];

    console.log("updated", newMapData);
    setMapData(newMapData);
  };

  return (
    <>
      <div className="heading">
        <h1>Work-Travel Job Finder</h1>
      </div>
      <hr />
      <div id="secOne">
        <SearchBox filterHandler={handleFilter} />
      </div>

      {/* <hr /> */}

      <div id="secTwo">
        <div className="container">
          <div className="row d-flex">
            <div className="col col-12 mt-5 col-md-5 order-2 order-md-1">
              <AllJobs
                companies={comp}
                onHeadingClick={handleOneCompLocation}
              />
            </div>
            <div className="map-col col-12 col-md-7 order-1 order-md-2">
              <div className="map bg-warning">
                <MapView states={mapData} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
