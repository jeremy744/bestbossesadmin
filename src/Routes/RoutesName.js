import BossesList from "../Pages/BossesList.jsx";
import EmployeesList from "../Pages/EmployeesList.jsx";
import PendingRequests from "../Pages/PendingRequests.jsx";
import BadgeIcon from "@mui/icons-material/Badge";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import { IoMdListBox } from "react-icons/io";
import PrivacyPolicy from "../Pages/privacy-policy";


export const routes = [
  {
    title: "Bosses List",
    name: "Bosses_List",
    icon: <IoMdListBox />,
    component: <BossesList />,
  },
  {
    title: "Employees List",
    name: "Employees_List",
    icon: <BadgeIcon />,
    component: <EmployeesList />,
  },
  {
    title: "Pending Requests",
    name: "Pending_Requests",
    icon: <AccessTimeFilledIcon />,
    component: <PendingRequests />,
  },
  {
    title: "Privacy Policy",
    name: "privacy-policy",  // Changed to match the URL in Footer.jsx
    icon: <AccessTimeFilledIcon />,
    component: <PrivacyPolicy />,
  },
];

export const Editroutes = [];

export const Addroutes = [];
