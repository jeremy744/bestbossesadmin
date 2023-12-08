import React, { useEffect, useState } from "react";
import { TextField, Typography } from "@mui/material";
import "./Login.css";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import logo from "../Assets/riwa-admin-logo.svg";
import InputField from "../Components/inputfield";
import ButtonComponent from "../Components/buttton";
import axios from "axios";
import { GetSingleData, SignIn } from "../NetworkCalls/Admin/ServerReq";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { toast } from "react-toastify";

const Login = () => {
  const history = useNavigate();
  const [loader, setLoader] = useState(false);
  const [Error, setError] = useState("");

  const [data, setData] = useState({
    admin_email: "",
    admin_password: "",
  });

  const isAdmin = localStorage.getItem("uid");

  const isAdminFunc = async () => {
    const docRef = await getDoc(doc(db, "AppInfo", "settings"));
    if (isAdmin == docRef.data().admin_uid) {
      history({ pathname: "/dashboard/bosses_list" });
    }
    return null;
  };

  //   useEffect(() => {
  //     isAdminFunc();
  //   }, [isAdmin]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    //  console.log("e.target",e.target.value)
    setData((preValue) => {
      return {
        ...preValue,
        [name]: value,
      };
    });
  };

  // const handleSubmit=(event)=>{

  // }

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      localStorage.setItem("uid", "wdkmLKDNMAKLDNAODNASODNAOS");
      history({ pathname: "/dashboard/bosses_list" });
    } catch (e) {
      console.error(e);
    }
  };

  //   const handleSubmit = async (event) => {
  //     event.preventDefault();
  //     setLoader(true);
  //     setError("");
  //     try {
  //       const response = await GetSingleData("AppInfo", "settings");
  //       if (
  //         response.admin_email === data.admin_email &&
  //         response.admin_password === data.admin_password
  //       ) {
  //         localStorage.setItem("uid", response.admin_uid);
  //         history({ pathname: "/dashboard/resturants" });
  //         setLoader(false);
  //       } else {
  //         toast.error("Invalid credentials");
  //       }
  //     } catch (error) {
  //       setLoader(true);
  //       setError(error);
  //     } finally {
  //       setLoader(false);
  //     }
  //   };

  return (
    <>
      <div
        className="main_container"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img src="/assets/login__logo.svg" alt="logo" />
        <div className="login_container">
          <div
            style={{
              margin: "40px 20px 10px 20px",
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
                name="admin_email"
                value={data.admin_email}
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
                }}
                type="password"
                required
                placeholder="Enter your password"
                name="admin_password"
                value={data.admin_password}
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
      </div>
    </>
  );
};

export default Login;
