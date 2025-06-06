import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Box, CircularProgress } from "@mui/material";
import { toast } from "react-toastify";
import BossesTable from "../Components/BossesTable";
import SearchBar from "../Components/SearchBar";
import Pagination from "../Components/Pagination";
import DeleteModal from "../Components/modals/DeleteModal";
import { GetAllData } from "../NetworkCalls/Products/ServerReq";
import { apiUrl, axiosInstance } from "../axios";

const PageContainer = styled.div`
  padding: 24px;
  background-color: #f5f6fe;
  min-height: 100vh;
  margin-left: 240px;
  width: calc(100% - 240px);
  margin-top: 64px;
`;

const Title = styled.h1`
  font-family: "Urbanist";
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24px;
`;

export const EmployeesList = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [pageData, setPageData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const handleClose = () => {
    setOpenModal(false);
  };

  const columns = [
    { key: "username", label: "Employee Name" },
    { key: "email", label: "Email" },
    { key: "jobTitle", label: "Job Title" },
    { key: "action", label: "Action" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      const userId = JSON.parse(localStorage.getItem("info"))?.userId;
      const response = await GetAllData(`user/allUsers?userId=${userId}`);
      setData(response);
      setFilteredData(response);
      setLoader(false);
    };
    fetchData();
  }, []);

  const handleSearch = (filters) => {
    const filtered = data.filter(emp => {
      return (
        (!filters.employeeName || emp.username.toLowerCase().includes(filters.employeeName.toLowerCase())) &&
        (!filters.jobTitle || emp.jobTitle.toLowerCase().includes(filters.jobTitle.toLowerCase()))
      );
    });
    setFilteredData(filtered);
  };

  const handleDeleteRequest = (user) => {
    setDeleteId(user._id);
    setOpenModal(true);
  };

  const handleDelete = async () => {
    const userId = JSON.parse(localStorage.getItem("info"))?.userId;
    try {
      await axiosInstance.delete(`${apiUrl}user/deleteUser/${deleteId}?userId=${userId}`);
      toast.success("Deleted Successfully");
      setFilteredData(prev => prev.filter(u => u._id !== deleteId));
    } catch (err) {
      toast.error("Delete Failed");
    } finally {
      setOpenModal(false);
    }
  };

  if (loader) return <PageContainer><Box display="flex" justifyContent="center"><CircularProgress /></Box></PageContainer>;

  return (
    <PageContainer>
      <Title>Employees List</Title>
      <SearchBar
        fields={[
          { name: "employeeName", placeholder: "Employee Name", props: { style: { width: "198px" } } },
          { name: "jobTitle", placeholder: "Job Title", props: { style: { width: "198px" } } }
        ]}
        onSearch={handleSearch}
        buttonText="Search"
      />
      <BossesTable
        data={pageData}
        columns={columns}
        onActionClick={handleDeleteRequest}
        actionLabel="Delete"
        showAvatar={false}
      />
      <Box display="flex" justifyContent="flex-end" mt={2}>
        <Pagination data={filteredData} setPageData={setPageData} itemsPerPage={10} />
      </Box>
      <DeleteModal
        open={openModal}
        onClose={handleClose}
        onDelete={handleDelete}
        title="Are You Sure You Want to Remove This Employee?"
        description="This will permanently remove the employee from the platform and delete any recommendations they’ve submitted. This action cannot be undone."
        deleteButtonText="Delete Recommendation"
      />
    </PageContainer>
  );
};

export default EmployeesList;