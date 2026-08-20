import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRotate } from "@fortawesome/free-solid-svg-icons";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function adds() {
    setCount(count + 5);
  }

  function subs() {
    if (count >= 5) {
      setCount(count - 5);
    } else {
      setCount(0);
    }
  }

  function resets() {
    setCount(0);
  }

  return (
    <>
      <h1 className="main-heading">Counter App</h1>
      <div className="main-container">
        <div className="counting-number">
          <p>{count}</p>
        </div>

        <div className="add-sub-btn">
          <button className="dec" onClick={decrement}>
            -
          </button>
          <button className="inc" onClick={increment}>
            +
          </button>
        </div>

        <div className="buttons">
          <button className="sub" onClick={subs}>
            -5
          </button>
          <button className="reset" onClick={resets}>
            <FontAwesomeIcon icon={faRotate} />
          </button>
          <button className="add" onClick={adds}>
            +5
          </button>
        </div>
      </div>
    </>
  );
}

export default Counter;
