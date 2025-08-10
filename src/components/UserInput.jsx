import { useState } from "react";

export default function UserInput({ handleChange, userInput }) {
  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label Htmlfor="">
            Initial investment
            <input
              type="number"
              onChange={(event) =>
                handleChange("initInvest", event.target.value)
              }
              value={userInput.initInvest}
              required
            />
          </label>
        </p>
        <p>
          <label Htmlfor="">
            Annual investment
            <input
              type="number"
              onChange={(event) =>
                handleChange("annualInvest", event.target.value)
              }
              value={userInput.annualInvest}
              required
            />
          </label>
        </p>
      </div>
      <div className="input-group">
        <p>
          <label Htmlfor="">
            Expected return
            <input
              type="number"
              onChange={(event) =>
                handleChange("expectRet", event.target.value)
              }
              value={userInput.expectRet}
              required
            />
          </label>
        </p>
        <p>
          <label Htmlfor="">
            Duration
            <input
              type="number"
              onChange={(event) => handleChange("duration", event.target.value)}
              value={userInput.duration}
              required
            />
          </label>
        </p>
      </div>
    </section>
  );
}
