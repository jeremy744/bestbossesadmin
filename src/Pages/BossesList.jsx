import React, { useEffect, useState } from "react";
import styled from "styled-components";
import SearchBar from "../Components/SearchBar";
import BossesTable from "../Components/BossesTable";
import Pagination from "../Components/Pagination";
import { GetAllData } from "../NetworkCalls/Products/ServerReq";

const PageContainer = styled.div`
  padding: 24px;
  background-color: #f5f6fe;
  min-height: 100vh;
  margin-left: 240px;
  width: calc(100% - 240px);
`;

const Title = styled.h1`
  font-family: "Urbanist";
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24px;
`;

const PaginationContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
`;

const AllBosses = () => {
  const [loader, setLoader] = useState(true);
  const [allData, setAllData] = useState([]);
  const [displayData, setDisplayData] = useState([]);
  const [error, setError] = useState();

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      setLoader(true);
      const Info = localStorage.getItem("info");
      const userId = JSON.parse(Info)?.userId;
      const response = await GetAllData(`boss/allBosses?userId=${userId}`);

      // Transform data to match the table component's expected format
      const transformedData = response.map((boss) => ({
        _id: boss._id, // Add this line to include the _id
        bossName: boss.bossName,
        email: boss.email,
        companyName: boss.companyName,
        industry: boss.industry,
        profilePicture: boss.profilePicture || "",
        function: boss.function, // Include this if needed
        profileUrl: boss.profileUrl // Include this if needed
      }));

      console.log('Transformed data:', transformedData); // Debug log
      setAllData(transformedData);
      setDisplayData(transformedData.slice(0, 10));
    } catch (err) {
      console.log(err);
      setError("No Boss Record Found");
    } finally {
      setLoader(false);
    }
  };

  const handleSearch = (filters) => {
    let filtered = allData;
    if (filters.bossName) {
      filtered = filtered.filter((boss) =>
        boss.bossName.toLowerCase().includes(filters.bossName.toLowerCase())
      );
    }
    if (filters.company) {
      filtered = filtered.filter((boss) =>
        boss.companyName.toLowerCase().includes(filters.company.toLowerCase())
      );
    }
    if (filters.industry) {
      filtered = filtered.filter((boss) => boss.industry === filters.industry);
    }
    setDisplayData(filtered.slice(0, 10));
  };

  return (
    <PageContainer
      style={{
        padding: "24px",
        backgroundColor: "#f5f6fe",
        minHeight: "100vh",
        marginLeft: "240px",
        width: "calc(100% - 240px)",
        marginTop: "64px"
      }}>
      <Title>Bosses List</Title>
      <SearchBar onSearch={handleSearch} />
      {error ? (
        <div>{error}</div>
      ) : loader ? (
        <div>Loading Data...</div>
      ) : (
        <>
          <BossesTable data={displayData} />
          <PaginationContainer>
            <Pagination data={allData} setPageData={setDisplayData} />
          </PaginationContainer>
        </>
      )}
    </PageContainer>
  );
};

export default AllBosses;
