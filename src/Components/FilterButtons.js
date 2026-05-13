import React from "react";

export default function FilterButtons({
  filter,
  setFilter,
  options
}) {
  return (
    <div className="col-12 text-center filtering">
      <div className="row">
        
          {options.map((opt) => (
            <div className={window.innerWidth < 500 ? "col-6 center-col" : ""} key={opt.key}>
              <button 
                className={`butn ${opt.className || ""} ${ filter === opt.key ? "active" : "" }`}
                onClick={() => setFilter(opt.key)}
              >
                
                {opt.label} {opt.img && <img src={opt.img} alt="" />}
      
              </button>
            </div>
          ))}

      </div>
    </div>
  );
}