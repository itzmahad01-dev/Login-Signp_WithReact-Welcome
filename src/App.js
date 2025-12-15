import React, { useState } from "react";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (isLogin) {
      let found = users.find(
        (u) => u.email === data.email && u.password === data.password
      );

      if (found) {
        alert("Login Successful! Welcome " + found.name);
      } else {
        alert("Incorrect Email or Password!");
      }
    } else {
      let exists = users.find((u) => u.email === data.email);
      if (exists) {
        alert("Email already registered!");
        return;
      }

      users.push(data);
      localStorage.setItem("users", JSON.stringify(users));

      alert("Signup Successful!");
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <h2>{isLogin ? "Login" : "Signup"}</h2>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              style={styles.input}
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>

        <p>
          {isLogin ? "Don't have an account?" : "Already registered?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            style={styles.link}
          >
            {isLogin ? " Signup" : " Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    background: "#f0f0f0",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  box: {
    background: "#fff",
    padding: "25px",
    borderRadius: "10px",
    width: "300px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "blue",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px"
  },
  link: {
    color: "blue",
    cursor: "pointer",
    fontWeight: "bold"
  }
};