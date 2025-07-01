import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Box, CircularProgress, MenuItem, Typography } from "@mui/material";
import BossesTable from "../Components/BossesTable";
import SearchBar from "../Components/SearchBar";
import Pagination from "../Components/Pagination";
import BossDetailsModal from "../Components/SideModal";
import { GetAllData } from "../NetworkCalls/Products/ServerReq";
import { apiUrl, axiosInstance } from "../axios/index";

const PageContainer = styled('div')(({ theme }) => ({
  padding: "16px",
  backgroundColor: "#f5f6fe",
  minHeight: "100vh",
  marginLeft: "40px",
  width: "calc(100% - 40px)",
  marginTop: "64px",

  '@media (max-width: 768px)': {
    marginRight: "auto",
    marginLeft: "auto",
    width: "100%",
    padding: "12px"
  }
}));

const Title = styled.h1`
  font-family: 'Urbanist';
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24px;
`;

export const BossesList = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [pageData, setPageData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [selectedBoss, setSelectedBoss] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const columns = [
    { key: "bossName", label: "Boss Name" },
    { key: "email", label: "Email" },
    { key: "companyName", label: "Company" },
    { key: "industry", label: "Industry" },
    { key: "action", label: "Recommendation" }
  ];

  useEffect(() => {
    const fetchData = async () => {
      const userId = JSON.parse(localStorage.getItem("info"))?.userId;
      const response = await GetAllData(`boss/allBosses?userId=${userId}`);
      const transformed = response.map(boss => ({
        ...boss,
        bossName: boss.bossName,
        companyName: boss.companyName,
        profilePicture: boss.profilePicture || "/assets/boss1.svg"
      }));
      setData(transformed);
      setFilteredData(transformed);
      setLoader(false);

      // ✅ Open modal if bossId is present in URL
      const urlParams = new URLSearchParams(window.location.search);
      const bossId = urlParams.get("bossId");
      if (bossId) {
        const selected = transformed.find(b => b._id === bossId);
        if (selected) {
          setSelectedBoss(selected);
          setIsModalOpen(true);
        }
      }
    };
    fetchData();
  }, []);


  const handleSearch = async (filters) => {
    const userId = JSON.parse(localStorage.getItem("info"))?.userId;
    const token = localStorage.getItem("token");

    // Combine search fields into one text string
    const textQuery = [filters.bossName, filters.company, filters.industry]
      .filter(Boolean)
      .join(" ")
      .trim();

    // If all fields are empty, reset to original full data
    if (!textQuery) {
      setFilteredData(data);
      return;
    }

    try {
      const response = await axiosInstance.post(
        `${apiUrl}boss/searchAllBosses?userId=${userId}`,
        { text: textQuery },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = response.data.data;

      const transformed = result.map(boss => ({
        ...boss,
        profilePicture: boss.profilePicture || "/assets/boss1.svg",
      }));

      setFilteredData(transformed);
    } catch (error) {
      console.error("Boss search failed:", error);
      setFilteredData([]); // Show "No bosses found"
    }
  };





  const handleViewDetails = (boss) => {
    setSelectedBoss(boss);
    setIsModalOpen(true);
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
      <Title>Bosses List</Title>
      <SearchBar
        fields={[
          { name: "bossName", placeholder: "Boss Name", props: { style: { width: "198px", marginRight: "8px" } } },
          { name: "company", placeholder: "Company", props: { style: { width: "198px", marginRight: "8px" } } },
          {
            name: "industry",
            placeholder: "Industry",
            props: {
              select: true,
              displayEmpty: true,
              style: { width: "198px", marginRight: "8px" },
              children: [
                <MenuItem key="Technology" value="Technology">Technology</MenuItem>,
                <MenuItem key="Manufacturing" value="Manufacturing">Manufacturing</MenuItem>
              ]
            }
          }
        ]}
        onSearch={handleSearch}
        buttonText="Search"
      />
      {data.length === 0 && filteredData.length === 0 ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="200px">
          <Typography style={{ color: '#64748B', fontSize: '14px' }}>No bosses found</Typography>
        </Box>
      ) : (
        <>
          <div style={{ marginTop: "24px" }}>
            <BossesTable
              data={pageData}
              columns={columns}
              onActionClick={handleViewDetails}
              actionLabel="View Details"
              showAvatar
              avatarField="profilePicture"
              nameField="bossName"
            />
          </div>
          <Box display="flex" justifyContent="flex-end" mt={2}>
            <Pagination data={filteredData} setPageData={setPageData} itemsPerPage={10} />
          </Box>
        </>
      )}
      {selectedBoss && (
        <BossDetailsModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          bossDetails={selectedBoss}
          viewType="boss-list"
        />

      )}
    </PageContainer>
  );
};

export default BossesList;