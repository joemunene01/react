import React, { useEffect, useRef, useState } from "react";

// COUNTER COMPONENT
const Counter = ({ target, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !started.current) {
        started.current = true;

        let start = 0;
        const increment = target / (duration / 16);

        const update = () => {
          start += increment;
          if (start < target) {
            setCount(Math.floor(start));
            requestAnimationFrame(update);
          } else {
            setCount(target);
          }
        };

        update();
      }
    });

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <h4 ref={ref} className="countup">
      {count.toLocaleString()}
    </h4>
  );
};

// MAIN COMPONENT
const Counters = () => {
  return (
    <div className="container-fluid">
      <div className="row">

        <div className="col-lg-2 col-md-6 col-4 howaz">
          <div className="counter-box">
            <span className="icon">
              <i className="fas fa-users"></i>
            </span>

            <Counter target={700} duration={10000} />

            <div className="separate-line"></div>
            <p>Visitors</p>
          </div>
        </div>

        <div className="col-lg-2 col-md-6 col-4 howaz sm-display-none">
          <div className="counter-box">
            <span className="icon">
              <i className="fas fa-user-secret"></i>
            </span>

            <Counter target={260} duration={10000} />

            <div className="separate-line"></div>
            <p>Clients</p>
          </div>
        </div>

        <div className="col-lg-4 sm-display-none"></div>

        <div className="col-lg-2 col-md-6 col-4 howaz">
          <div className="counter-box">
            <span className="icon">
              <i className="fas fa-list-ol"></i>
            </span>

            <Counter target={1524} duration={10000} />

            <div className="separate-line"></div>
            <p>Logs Sold</p>
          </div>
        </div>

        <div className="col-lg-2 col-md-6 col-4 howaz">
          <div className="counter-box">
            <span className="icon">
              <i className="fas fa-closed-captioning"></i>
            </span>

            <Counter target={253} duration={10000} />

            <div className="separate-line"></div>
            <p>Bank Logs</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Counters;