import React, { useEffect, useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import ButtonComponent from "../Components/buttton";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";
import Footer from "../Components/Footer";
import { LoginUser } from "../NetworkCalls/Products/ServerReq";
import { apiUrl, axiosInstance } from "../axios";
import axios from "axios";

const Login = () => {
  const history = useNavigate();
  const [loader, setLoader] = useState(false);
  const [Error, setError] = useState("");

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [passwordTyping, setPasswordTyping] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const isAdmin = localStorage.getItem("uid");

  const handleChange = (e) => {
    const { name, value } = e.target;
    //  console.log("e.target",e.target.value)

    if (name == "password") {
      setPasswordTyping(true);
    }
    if (value == "") {
      setPasswordTyping(false);
    }

    setData((preValue) => {
      return {
        ...preValue,
        [name]: value,
      };
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoader(true);
    setError("");
    try {
      const response = await axios.post(`${apiUrl}user/loginAdmin`, data);
      console.log("response", response);
      if (response?.data?.success) {
        console.log("---: ", response.data.data);
        let user = {
          userId: response.data.data.userId,
          token: response?.data.data.token,
        };

        localStorage.setItem("info", JSON.stringify(user));
        history({ pathname: "/dashboard/bosses_list" });
        setLoader(false);
      }
    } catch (error) {
      // console.log("errorerror: ", error.message);
      // console.log("errorerror: ", error.response.data.response.message);
      setLoader(true);
      if (error?.response?.data?.response?.message) {
        setError(error?.response?.data?.response?.message);
      } else {
        setError("Internal Server Error");
      }
    } finally {
      setLoader(false);
    }
  };

  const checkUserToken = () => {
    const Info = localStorage.getItem("info");
    const userToken = JSON.parse(Info)?.token;

    if (userToken || userToken !== "undefined") {
      setIsLoggedIn(true);
      return history("/dashboard/bosses_list");
    }

    setIsLoggedIn(false);
  };

  useEffect(() => {
    checkUserToken();
  }, [isLoggedIn]);

  return (
    <>
      {/* {Error && <div>{Error}</div>} */}

      <div
        className="main_container"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        <img
          src="/assets/login__logo.svg"
          alt="logo"
          style={{
            width: "200px",
            marginBottom: "15px",
            marginTop: "-40px",
          }}
        />
        <div className="login_container">
          <div
            style={{
              margin: "40px 30px 20px 30px",
              width: "100%",
              textAlign: "center",
            }}
          >
            <h1
              style={{
                fontWeight: "bold",
              }}
            >
              Admin Panel
            </h1>
            <h3
              style={{
                fontWeight: "100",
                color: "#181C23",
              }}
            >
              Login in with your credentials
            </h3>
          </div>
          <form onSubmit={handleSubmit} style={{ width: "90%" }}>
            <div className="textfields_div">
              <p
                style={{
                  color: "#181C23",
                  fontWeight: "bold",
                }}
              >
                Email
              </p>

              <input
                style={{
                  width: "100%",
                  padding: "12px 0",
                  borderBottom: "1px solid #757B85",
                  outline: "none",
                }}
                type="email"
                required
                name="email"
                value={data.email}
                placeholder="Enter your email address"
                onChange={handleChange}
              />
            </div>

            <div className="textfields_div">
              <p
                style={{
                  color: "#181C23",
                  fontWeight: "bold",
                }}
              >
                Password
              </p>

              <input
                style={{
                  width: "100%",
                  padding: "12px 0",
                  borderBottom: "1px solid #757B85",
                  outline: "none",
                  fontFamily: passwordTyping ? "auto" : "Urbanist",
                }}
                type="password"
                required
                placeholder="Enter your password"
                name="password"
                value={data.password}
                onChange={handleChange}
              />
            </div>

            <div>
              <ButtonComponent loader={loader} name="Login" type="submit" />
              <div
                style={{
                  color: "#E12F2F",
                  fontWeight: 500,
                  textAlign: "center",
                  fontSize: "14px",
                }}
              >
                {Error}
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default Login;
