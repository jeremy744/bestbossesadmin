import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Box, CircularProgress, MenuItem } from "@mui/material";
import BossesTable from "../Components/BossesTable";
import SearchBar from "../Components/SearchBar";
import Pagination from "../Components/Pagination";
import BossDetailsModal from "../Components/SideModal";
import { GetAllData } from "../NetworkCalls/Products/ServerReq";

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
    };
    fetchData();
  }, []);

  const handleSearch = (filters) => {
    const filtered = data.filter(boss => {
      return (
        (!filters.bossName || boss.bossName.toLowerCase().includes(filters.bossName.toLowerCase())) &&
        (!filters.company || boss.companyName.toLowerCase().includes(filters.company.toLowerCase())) &&
        (!filters.industry || boss.industry === filters.industry)
      );
    });
    setFilteredData(filtered);
  };

  const handleViewDetails = (boss) => {
    setSelectedBoss(boss);
    setIsModalOpen(true);
  };

  if (loader) return <PageContainer><Box display="flex" justifyContent="center"><CircularProgress /></Box></PageContainer>;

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
      <BossesTable
        data={pageData}
        columns={columns}
        onActionClick={handleViewDetails}
        actionLabel="View Details"
        showAvatar
        avatarField="profilePicture"
        nameField="bossName"
      />
      <Box display="flex" justifyContent="center" mt={2}>
        <Pagination data={filteredData} setPageData={setPageData} itemsPerPage={10} />
      </Box>
      {selectedBoss && (
        <BossDetailsModal open={isModalOpen} onClose={() => setIsModalOpen(false)} bossDetails={selectedBoss} />
      )}
    </PageContainer>
  );
};

export default BossesList;