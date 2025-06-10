import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Box, CircularProgress, Typography } from "@mui/material";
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
  const [deleteLoading, setDeleteLoading] = useState(false);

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

  const handleSearch = async (filters) => {
    const userId = JSON.parse(localStorage.getItem("info"))?.userId;
    const token = localStorage.getItem("token");

    // Combine employee name + job title into one search string
    const textQuery = [filters.employeeName, filters.jobTitle]
      .filter(Boolean)
      .join(" ")
      .trim();

    // Reset to all data if fields are empty
    if (!textQuery) {
      setFilteredData(data);
      return;
    }

    try {
      const response = await axiosInstance.post(
        `${apiUrl}user/search?userId=${userId}`,
        { text: textQuery },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFilteredData(response.data.data);
    } catch (error) {
      console.error("Employee search failed:", error);
      setFilteredData([]); // Show "No employees found"
    }
  };

  const handleDeleteRequest = (user) => {
    setDeleteId(user._id);
    setOpenModal(true);
  };

  const handleDelete = async () => {
    const userId = JSON.parse(localStorage.getItem("info"))?.userId;
    setDeleteLoading(true);
    try {
      await axiosInstance.delete(`${apiUrl}user/deleteUser/${deleteId}?userId=${userId}`);
      toast.success("Deleted Successfully");
      setFilteredData(prev => prev.filter(u => u._id !== deleteId));
    } catch (err) {
      toast.error("Delete Failed");
    } finally {
      setDeleteLoading(false);
      setOpenModal(false);
    }
  };

  if (loader) {
    return (
      <PageContainer>
        <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
          <CircularProgress color="inherit" sx={{ color: "#12188A" }} />
        </Box>
      </PageContainer>
    );
  }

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
      {data.length === 0 && filteredData.length === 0 ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="200px">
          <Typography style={{ color: '#64748B', fontSize: '14px' }}>No employees found</Typography>
        </Box>
      ) : (
        <>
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
        </>
      )}
      <DeleteModal
        open={openModal}
        onClose={handleClose}
        onDelete={handleDelete}
        title="Are You Sure You Want to Remove This Employee?"
        description="This will permanently remove the employee from the platform and delete any recommendations they've submitted. This action cannot be undone."
        deleteButtonText="Delete Employee"
        isDeleting={deleteLoading}
      />
    </PageContainer>
  );
};

export default EmployeesList;