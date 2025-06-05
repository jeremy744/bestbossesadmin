import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import {
  Box,
  Chip as MuiChip,
  Divider as MuiDivider,
  Grid,
  IconButton,
  Paper as MuiPaper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Toolbar,
  Tooltip,
  Typography,
  CircularProgress,
} from "@mui/material";

import { green, orange, red } from "@mui/material/colors";
import {
  RemoveRedEye as RemoveRedEyeIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
} from "@mui/icons-material";
import { spacing } from "@mui/system";
import SearchBar from "../Components/SearchBar";
import { ExportToExcel } from "../Components/ExportToExcel";
import ImportExcel from "../Components/ImportExcel";
import DeleteModal from "../Components/modals/DeleteModal";
import { EditData, GetAllData } from "../NetworkCalls/Products/ServerReq";
import ApproveModal from "../Components/modals/ApproveModal";
import { toast } from "react-toastify";
import { apiUrl, axiosInstance } from "../axios";
const Divider = styled(MuiDivider)(spacing);
const Paper = styled(MuiPaper)(spacing);
const Chip = styled(MuiChip)`
  ${spacing};
  background: ${(props) => props.shipped && green[500]};
  background: ${(props) => props.processing && orange[700]};
  background: ${(props) => props.cancelled && red[500]};
  color: #fff;
`;

const Spacer = styled.div`
  flex: 1 1 100%;
`;

const ToolbarTitle = styled.div`
  min-width: 150px;
`;

function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

function getComparator(order, orderBy) {
  return order === "desc"
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

function stableSort(array, comparator) {
  const stabilizedThis = array?.map((el, index) => [el, index]);
  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });
  return stabilizedThis.map((el) => el[0]);
}

const headCells = [
  { id: "User Name", alignment: "left", label: "User Name" },
  { id: "Boss Name", alignment: "left", label: "Boss Name" },
  { id: "Recommendation", alignment: "left", label: "Recommendation" },
  { id: "Action", alignment: "left", label: "Action" },
];

function EnhancedTableHead(props) {
  const { order, orderBy, onRequestSort } = props;
  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead>
      <TableRow>
        {headCells.map((headCell) => (
          <TableCell
            sx={{ height: 100 }}
            key={headCell.id}
            align={headCell.alignment}
            padding={headCell.disablePadding ? "none" : "default"}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <Box>
              <TableSortLabel
                active={orderBy === headCell.id}
                direction={orderBy === headCell.id ? order : "asc"}
                onClick={createSortHandler(headCell.id)}
                style={{
                  color: "#181C23",
                  fontWeight: 600,
                  fontSize: "15px",
                }}
              >
                {headCell.label}
              </TableSortLabel>
            </Box>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

let EnhancedTableToolbar = (props) => {
  const { numSelected } = props;
  const [searched, setSearched] = React.useState("");
  let array = ["Restaurants", "Wineries", "Breweries"];
  return (
    <div
      style={{
        display: "flex",
        // width: "350px",
        alignItems: "center",
      }}
    >
      <div style={{ width: "70%", marginLeft: "10px", display: "flex" }}>
        {array.map((item) => (
          <Typography
            variant="h6"
            id="tableTitle"
            style={{
              cursor: "pointer",
              textDecoration: item == props.category ? "underline" : "",
              marginRight: "10px",
            }}
            onClick={() => props.setCategory(item)}
          >
            {item}
          </Typography>
        ))}
      </div>
      <div style={{ width: "30%" }}>
        <SearchBar
          label={`Search ${props.category}`}
          value={searched}
          onChange={(val) => {
            setSearched(val);
            props.onSearch(val);
          }}
        />
      </div>
    </div>
  );
};

function EnhancedTable({ data, setData, setReloadData }) {
  const [order, setOrder] = React.useState("asc");
  const [orderBy, setOrderBy] = React.useState("customer");
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [loader, setLoader] = React.useState(false);
  const [fixedData, setFixedData] = React.useState([]);
  const [category, setCategory] = React.useState("Restaurants");

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelecteds = data?.map((n) => n.id);
      setSelected(newSelecteds);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, id) => {
    const selectedIndex = selected.indexOf(id);
    let newSelected = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, id);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1)
      );
    }

    setSelected(newSelected);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const isSelected = (id) => selected.indexOf(id) !== -1;

  const emptyRows =
    rowsPerPage - Math.min(rowsPerPage, data?.length - page * rowsPerPage);

  const handleSearch = (val) => {
    console.log(val);
    if (!val) {
      setData(fixedData);
      return;
    }
    const filteredRows = fixedData.filter((row) => {
      return row.businessName?.toLowerCase().includes(val?.toLowerCase());
    });
    console.log(filteredRows);
    setData(filteredRows);
  };
  const [openDeleteModal, setOpenDeleteModal] = React.useState(false);
  const [openApproveModal, setOpenApproveModal] = React.useState(false);
  const [deleteRecommendationId, setDeleteRecommendationId] =
    React.useState("");
  const [approveRecommendationId, setApproveRecommendationId] =
    React.useState("");
  const [isExpanded, setIsExpanded] = React.useState({});
  const [isApproveLoading, setIsApproveLoading] = React.useState(false);
  const [isDeleteLoading, setIsDeleteLoading] = React.useState(false);

  const handleDeleteModalOpen = (recommendationId) => {
    setDeleteRecommendationId(recommendationId);
    setOpenDeleteModal(true);
  };

  const handleApproveModalOpen = (recommendationId) => {
    setApproveRecommendationId(recommendationId);
    setOpenApproveModal(true);
  };

  const handleApproveRecommendation = async () => {
    const Info = localStorage.getItem("info");
    const userId = JSON.parse(Info)?.userId;
    console.log("userIddddddddddd: ", userId);

    console.log("handleApproveRecommendation: ", approveRecommendationId);
    const requestBody = {
      id: approveRecommendationId,
    };
    setIsApproveLoading(true);
    try {
      const response = await axiosInstance.put(
        `${apiUrl}recommendation/approveRecommendation?userId=${userId}`,
        requestBody
      );
      console.log("response::: ", response?.data?.message);
      if (response?.data?.status) {
        toast.success(response?.data?.message);
      }
      setIsApproveLoading(false);
      setOpenApproveModal(false);
      setReloadData(true);
    } catch (error) {
      console.log("catch error: ", error);
      toast.error("Internal Server Error");
      setIsApproveLoading(false);
      setOpenApproveModal(false);
    }
  };

  // const handleApproveRecommendation = async () => {
  //   const Info = localStorage.getItem("info");
  //   const userId = JSON.parse(Info)?.userId;
  //   console.log("userIddddddddddd: ", userId);

  //   console.log("handleApproveRecommendation: ", approveRecommendationId);
  //   const requestBody = {
  //     id: approveRecommendationId,
  //   };
  // };

  const handleDeleteRecommendation = async () => {
    const Info = localStorage.getItem("info");
    const userId = JSON.parse(Info)?.userId;
    console.log("userIddddddddddd: ", userId);

    console.log("handleApproveRecommendation: ", deleteRecommendationId);

    setIsDeleteLoading(true);
    try {
      const response = await axiosInstance.delete(
        `${apiUrl}recommendation/deleteRecommendation/${deleteRecommendationId}?userId=${userId}`
      );
      console.log("response::: ", response?.data?.message);
      if (response?.data?.status) {
        toast.success(response?.data?.message);
      }
      setIsDeleteLoading(false);
      setOpenDeleteModal(false);
      setReloadData(true);
    } catch (error) {
      console.log("catch error: ", error);
      toast.error("Internal Server Error");
      setIsDeleteLoading(false);
      setOpenDeleteModal(false);
    }
  };

  const toggleExpanded = (id) => {
    setIsExpanded((prevExpanded) => ({
      ...prevExpanded,
      [id]: !prevExpanded[id],
    }));
  };

  return (
    <div style={{
      padding: "24px",
      backgroundColor: "#f5f6fe",
      minHeight: "100vh",
      marginLeft: "240px",
      width: "calc(100% - 240px)",
      marginTop: "64px"
    }}>
      {loader ? (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <CircularProgress />
        </div>
      ) : (
        <>
          <Paper
            sx={{ width: "100%" }}
            style={{
              boxShadow: "none !important",
              border: "1px solid rgba(76, 78, 100, 0.25)",
              borderRadius: "10px",
            }}
          >
            {/* <EnhancedTableToolbar
              onSearch={(val) => handleSearch(val)}
              numSelected={selected.length}
              setCategory={setCategory}
              category={category}
            /> */}

            <TableContainer style={{ height: "70vh" }}>
              <Table
                aria-labelledby="tableTitle"
                size={"large"}
                aria-label="enhanced table"
              >
                <EnhancedTableHead
                  numSelected={selected.length}
                  order={order}
                  orderBy={orderBy}
                  onSelectAllClick={handleSelectAllClick}
                  onRequestSort={handleRequestSort}
                  rowCount={data?.length}
                />
                <TableBody>
                  {stableSort(data, getComparator(order, orderBy))
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((row, index) => {
                      const isItemSelected = isSelected(row?._id);
                      return (
                        <TableRow
                          // onClick={()=>history("/dashboard/add_menu")}

                          hover
                          role="checkbox"
                          aria-checked={isItemSelected}
                          tabIndex={-1}
                          key={`${row?._id}-${index}`}
                          selected={isItemSelected}
                        >
                          {/* <TableCell align="left">
                            <Typography
                              style={{ fontWeight: "600", fontSize: "16px" }}
                            >
                              {index + 1}.
                            </Typography>{" "}
                          </TableCell> */}
                          <TableCell align="left">
                            {" "}
                            <Typography
                              style={{ fontSize: "15px", width: "150px" }}
                            >
                              {row?.userName}
                            </Typography>{" "}
                          </TableCell>
                          <TableCell align="left">
                            {" "}
                            <Typography style={{ fontSize: "15px" }}>
                              {row?.bossName}
                            </Typography>{" "}
                          </TableCell>
                          <TableCell align="left">
                            {" "}
                            <Typography
                              style={{
                                fontSize: "15px",
                                width: "300px",
                                wordWrap: "break-word",
                              }}
                            >
                              {row?.recommendation ? (
                                <>
                                  {(() => {
                                    const recommendationText = `${row.recommendation.q1 || ""} ${row.recommendation.q2 || ""} ${row.recommendation.q3 || ""} ${row.recommendation.q4 || ""}`;
                                    return isExpanded[row._id]
                                      ? recommendationText
                                      : `${recommendationText.slice(0, 40)}...`;
                                  })()}
                                  <span
                                    onClick={() => toggleExpanded(row._id)}
                                    style={{
                                      color: "#12188A",
                                      fontWeight: "bold",
                                      cursor: "pointer",
                                      fontSize: "13px",
                                      marginLeft: "5px",
                                    }}
                                  >
                                    {isExpanded[row._id] ? "Show less" : "View more"}
                                  </span>
                                </>
                              ) : (
                                "No recommendation"
                              )}
                            </Typography>
                          </TableCell>

                          <TableCell align="left">
                            {" "}
                            <div
                              style={{
                                display: "flex",
                                gap: "20px",
                                fontFamily:"Urbanist",
                              }}
                            >
                              <p
                                onClick={() => handleApproveModalOpen(row?._id)}
                                style={{
                                  fontWeight: "600",
                                  fontSize: "16px",
                                  color: "#03A600",
                                  cursor: "pointer",
                                }}
                              >
                                Approve
                                {/* <CircularProgress /> */}
                              </p>{" "}
                              <p
                                onClick={() => handleDeleteModalOpen(row?._id)}
                                style={{
                                  fontWeight: "600",
                                  fontSize: "16px",
                                  color: "red",
                                  cursor: "pointer",
                                }}
                              >
                                Delete
                              </p>{" "}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={data.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onChangePage={handleChangePage}
              onChangeRowsPerPage={handleChangeRowsPerPage}
            />
          </Paper>

          <DeleteModal
            open={openDeleteModal}
            handleClose={() => setOpenDeleteModal(false)}
            bossId={deleteRecommendationId}
          >
            <h1
              style={{
                fontSize: "22px",
                fontWeight: "bold",
                fontFamily:"Urbanist",
              }}
            >
              Delete?
            </h1>
            <p
              style={{
                marginTop: "10px",
                fontSize: "16px",
                fontFamily:"Urbanist",
              }}
            >
              Are you sure you want to delete?
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: "1rem",
                marginTop: "1rem",
              }}
            >
              <p
                onClick={() => setOpenDeleteModal(false)}
                style={{
                  textDecoration: "underline",
                  color: "#12188A",
                  cursor: "pointer",
                }}
              >
                Cancel
              </p>

              <p
                // onClick={() => setOpenDeleteModal(false)}
                onClick={handleDeleteRecommendation}
                style={{
                  padding: "8px 22px",
                  borderRadius: "30px",
                  backgroundColor: "#12188A",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                {isDeleteLoading ? <CircularProgress size={15} /> : "Delete"}
              </p>
            </div>
          </DeleteModal>

          <ApproveModal
            open={openApproveModal}
            handleClose={() => setOpenApproveModal(false)}
            bossId={approveRecommendationId}
          >
            <h1
              style={{
                fontSize: "22px",
                fontWeight: "bold",
                fontFamily:"Urbanist",
              }}
            >
              Approve?
            </h1>
            <p
              style={{
                marginTop: "10px",
                fontSize: "16px",
                fontFamily:"Urbanist",
              }}
            >
              Are you sure you want to Approve?
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: "1rem",
                marginTop: "1rem",
              }}
            >
              <p
                onClick={() => setOpenApproveModal(false)}
                style={{
                  textDecoration: "underline",
                  color: "#12188A",
                  cursor: "pointer",
                }}
              >
                Cancel
              </p>

              <p
                onClick={handleApproveRecommendation}
                style={{
                  width: "100px",
                  textAlign: "center",
                  padding: "8px 0px",
                  borderRadius: "30px",
                  backgroundColor: "#12188A",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                {/* setIsApproveLoading(true); */}
                {isApproveLoading ? <CircularProgress size={15} /> : "Approve"}
              </p>
            </div>
          </ApproveModal>
        </>
      )}
    </div>
  );
}

const PendingRequests = () => {
  const history = useNavigate();

  const [loader, setLoader] = useState(true);
  const [data, setData] = useState();
  const [error, setError] = useState();
  const [reloadData, setReloadData] = useState(false);

  useEffect(() => {
    getData();
    setReloadData(false);
  }, [reloadData]);

  const getData = async () => {
    try {
      setLoader(true);
      const Info = localStorage.getItem("info");
      const userId = JSON.parse(Info)?.userId;
      console.log("userIddddddddddd: ", userId);

      const response = await GetAllData(
        `recommendation/allPendingRecommendations?userId=${userId}`
      );

      console.log("response: ", response);
      setData(response);
      // setFixedData(response);
    } catch (err) {
      setError("No Pending Request Found");
      console.log("catch err: ", err);
    } finally {
      setLoader(false);
    }
  };

  return (
    <React.Fragment>
      {/* <Helmet title="Orders" /> */}
      {error && <div>{error}</div>}
      {!error &&
        (loader ? (
          <div>Loading Data...</div>
        ) : (
          <Grid container spacing={6}>
            <Grid item xs={12}>
              <EnhancedTable
                data={data}
                setData={setData}
                setReloadData={setReloadData}
              />
            </Grid>
          </Grid>
        ))}
    </React.Fragment>
  );
};

export default PendingRequests;
