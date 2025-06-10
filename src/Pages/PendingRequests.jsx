import React, { useEffect, useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import styled from "styled-components";
import BossesTable from "../Components/BossesTable";
import Pagination from "../Components/Pagination";
import ApproveModal from "../Components/modals/ApproveModal";
import DeleteModal from "../Components/modals/DeleteModal";
import BossDetailsModal from "../Components/SideModal";
import { GetAllData } from "../NetworkCalls/Products/ServerReq";
import { axiosInstance } from "../axios/index";
import ConfirmRejectModal from "../Components/modals/ConfirmRejectModal";
import ConfirmApproveModal from "../Components/modals/ConfirmApproveModal";

const PageContainer = styled.div`
  padding: 24px;
  background-color: #f5f6fe;
  min-height: 100vh;
  margin-left: 240px;
  width: calc(100% - 240px);
  margin-top: 64px;
`;

const Title = styled.h1`
  font-family: 'Urbanist';
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24px;
`;

const PendingRequests = () => {
  const [data, setData] = useState([]);
  const [pageData, setPageData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [openApprove, setOpenApprove] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedBoss, setSelectedBoss] = useState(null);
  const [openSideModal, setOpenSideModal] = useState(false);
  const [confirmApproveModalOpen, setConfirmApproveModalOpen] = useState(false);
  const [bossToApprove, setBossToApprove] = useState(null);
  const [confirmRejectModalOpen, setConfirmRejectModalOpen] = useState(false);
  const [bossToReject, setBossToReject] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [approveLoading, setApproveLoading] = useState(false);
  const [rejectLoading, setRejectLoading] = useState(false);

  const columns = [
    { key: "userName", label: "Recommended By" },
    { key: "bossName", label: "Boss Name" },
    { key: "companyName", label: "Company" },
    { key: "industry", label: "Industry" },
    { key: "action", label: "Recommendation" }
  ];

  const handleReject = async (item) => {
    try {
      setRejectLoading(true);
      const userId = JSON.parse(localStorage.getItem("info"))?.userId;
      const response = await axiosInstance.post(
        `recommendation/reject-recommendation?userId=${userId}`,
        { id: item._id }
      );
      console.log("Rejection Success:", response.data);
      setOpenSideModal(false);
      setConfirmRejectModalOpen(false);
      window.location.reload();
    } catch (error) {
      console.error("Rejection Failed:", error);
    } finally {
      setRejectLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const userId = JSON.parse(localStorage.getItem("info"))?.userId;
      const response = await GetAllData(`recommendation/allPendingRecommendations?userId=${userId}`);
      setData(response);
      setFilteredData(response);
      setLoader(false);
    };
    fetchData();
  }, []);

  const handleApprove = async (item) => {
    try {
      setApproveLoading(true);
      const userId = JSON.parse(localStorage.getItem("info"))?.userId;
      const response = await axiosInstance.put(
        `recommendation/approveRecommendation?userId=${userId}`,
        {
          id: item._id,
        }
      );
      console.log("Approval Success:", response.data);
      setOpenApprove(false);
      setOpenSideModal(false);
      window.location.reload();
    } catch (error) {
      console.error("Approval Failed:", error);
    } finally {
      setApproveLoading(false);
    }
  };

  const handleDelete = async () => {
    console.log("Deleting", selectedItem);
    // API call logic here
    setOpenDelete(false);
  };

  const handleViewDetails = (item) => {
    setSelectedBoss(item);
    setOpenSideModal(true);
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
      <Title>Pending Requests</Title>

      {data.length === 0 ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="200px">
          <Typography style={{ color: '#64748B', fontSize: '14px' }}>No Pending Recomendations</Typography>
        </Box>
      ) : (
        <>
          <BossesTable
            data={pageData}
            columns={columns}
            onActionClick={handleViewDetails}
            actionLabel="View"
            showAvatar={false}
          />
          <Box display="flex" justifyContent="flex-end" mt={2}>
            <Pagination data={filteredData} setPageData={setPageData} itemsPerPage={10} />
          </Box>
        </>
      )}

      <DeleteModal
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        onDelete={handleDelete}
        isDeleting={deleteLoading}
      />
      {selectedBoss && (
        <BossDetailsModal
          open={openSideModal}
          onClose={() => setOpenSideModal(false)}
          bossDetails={selectedBoss}
          viewType="pending-request"
          onApprove={() => {
            setBossToApprove(selectedBoss);
            setConfirmApproveModalOpen(true);
          }}

          onReject={() => {
            setBossToReject(selectedBoss);
            setConfirmRejectModalOpen(true);
          }}

        />


      )}
      <ConfirmApproveModal
        open={confirmApproveModalOpen}
        onClose={() => setConfirmApproveModalOpen(false)}
        onConfirm={() => {
          handleApprove(bossToApprove);
        }}
        loader={approveLoading}
      />

      <ConfirmRejectModal
        open={confirmRejectModalOpen}
        onClose={() => setConfirmRejectModalOpen(false)}
        onConfirm={() => handleReject(bossToReject)}
        loader={rejectLoading}
      />
    </PageContainer>
  );
};

export default PendingRequests;
