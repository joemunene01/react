import React, { useContext, useMemo, useState } from "react";
import { CartContext } from "../context/CartContext";

export default function Alerts() {
  const { cart } = useContext(CartContext);
  const [closedAlerts, setClosedAlerts] = useState([]);

  const alerts = useMemo(() => {
    const baseAlerts = [
      {
        id: 1,
        type: "primary",
        text: (
          <>
            Added <strong>Wells Fargo [CHECKING]</strong>
          </>
        ),
      },
      {
        id: 2,
        type: "primary",
        text: (
          <>
            Added <strong>Chime Bank [SPENDING]</strong>
          </>
        ),
      },
      {
        id: 3,
        type: "warning",
        text: (
          <>
            <i className="fas fa-user-check sm-display-none"></i> Admin:{" "}
            <strong>email@dark-nets.com</strong>
          </>
        ),
      },
      {
        id: 4,
        type: "success",
        text: (
          <>
            <i className="fas fa-check sm-display-none"></i> Sold{" "}
            <strong>P.N.C Bank [CHECKING]</strong>
          </>
        ),
      },
      {
        id: 5,
        type: cart.length > 1 ? "success display-none" : "success",
        text: (
          <>
            <i className="fas fa-check sm-display-none"></i> Sold{" "}
            <strong>Chime Bank [SPENDING]</strong>
          </>
        ),
      },
    ];

    const dynamicAlerts = [];

    if (cart.length > 0) {
      cart.forEach((item, index) => {
        dynamicAlerts.push({
          id: `cart-${index}`,
          type: "warning",
          text: (
            <>
              <i className="fas fa-toggle-off sm-display-none"></i> Cart:{" "}
              <strong>
                {item.bank} [{item.account.toUpperCase()}]
              </strong>
            </>
          ),
        });
      });
    } else {
      dynamicAlerts.push({
        id: "empty",
        type: "success",
        text: (
          <>
            <i className="fas fa-check sm-display-none"></i> Sold{" "}
            <strong>Woodforest [CHECKING]</strong>
          </>
        ),
      });
    }

    return [...dynamicAlerts, ...baseAlerts];
  }, [cart]);

  const visibleAlerts = alerts.filter(
    (alert) => !closedAlerts.includes(alert.id)
  );

  return (
    <div className="cart-alerts">
      {visibleAlerts.map((alert) => (
        <div
          key={alert.id}
          className={`alert alert-${alert.type} alert-dismissible fade show`}
          role="alert"
        >
          {alert.text}

          <button
            type="button"
            className="btn-close"
            onClick={() =>
              setClosedAlerts((prev) => [...prev, alert.id])
            }
          >
            &times;
          </button>
        </div>
      ))}
    </div>
  );
}