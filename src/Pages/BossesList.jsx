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
} from "@material-ui/core";

import { spacing } from "@material-ui/system";
import SearchBar from "../Components/SearchBar";
import DeleteModal from "../Components/modals/DeleteModal";
import { GetAllData } from "../NetworkCalls/Products/ServerReq";
import { apiUrl, axiosInstance } from "../axios";
import { toast } from "react-toastify";

const Paper = styled(MuiPaper)(spacing);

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
  const stabilizedThis = array.map((el, index) => [el, index]);
  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });
  return stabilizedThis.map((el) => el[0]);
}

const headCells = [
  { id: "Boss Name", alignment: "left", label: "Boss Name" },
  { id: "Email", alignment: "left", label: "Email" },
  { id: "LinkedIn URL", alignment: "left", label: "LinkedIn URL" },
  { id: "Company", alignment: "left", label: "Company" },
  { id: "Industry", alignment: "left", label: "Industry" },
  { id: "Function", alignment: "left", label: "Function" },
  // { id: "Recommendation", alignment: "left", label: "Recommendation" },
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

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelecteds = data.map((n) => n.id);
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
  const [deleteBossId, setDeleteBossId] = React.useState("");
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [isDeleteLoading, setIsDeleteLoading] = React.useState(false);

  const handleDeleteModalOpen = (bossId) => {
    setDeleteBossId(bossId);
    setOpenDeleteModal(true);
  };

  const handleDeleteUser = async () => {
    const Info = localStorage.getItem("info");
    const userId = JSON.parse(Info)?.userId;
    console.log("userIddddddddddd: ", userId);

    console.log("handleApproveRecommendation: ", deleteBossId);

    setIsDeleteLoading(true);
    try {
      const response = await axiosInstance.delete(
        `${apiUrl}boss/deleteBoss/${deleteBossId}?userId=${userId}`
      );
      console.log("response::: ", response);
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

  return (
    <div>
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
                              {row?.bossName}
                            </Typography>{" "}
                          </TableCell>
                          <TableCell align="left">
                            {" "}
                            <Typography style={{ fontSize: "15px" }}>
                              {row?.email}
                            </Typography>{" "}
                          </TableCell>
                          <TableCell align="left">
                            {" "}
                            <Typography
                              style={{ fontSize: "15px", width: "280px" }}
                            >
                              {row?.profileUrl}
                            </Typography>{" "}
                          </TableCell>
                          <TableCell align="left">
                            {" "}
                            <Typography style={{ fontSize: "15px" }}>
                              {row?.companyName}
                            </Typography>{" "}
                          </TableCell>

                          <TableCell align="left">
                            {" "}
                            <Typography style={{ fontSize: "15px" }}>
                              {row?.industry}
                            </Typography>{" "}
                          </TableCell>

                          <TableCell align="left">
                            {" "}
                            <Typography
                              style={{ fontSize: "15px", width: "220px" }}
                            >
                              {row?.function}
                            </Typography>{" "}
                          </TableCell>

                          {/* <TableCell align="left">
                            {" "}
                            <Typography
                              style={{ fontSize: "15px", width: "300px" }}
                            >
                              {isExpanded
                                ? row.recommendation
                                : `${row.recommendation.slice(0, 40)}`}
                              <span
                                onClick={() => setIsExpanded(!isExpanded)}
                                style={{
                                  color: "#12188A",
                                  fontWeight: "bold",
                                  cursor: "pointer",
                                  fontSize: "13px",
                                  marginLeft: "5px",
                                }}
                              >
                                {isExpanded ? "Show less" : "View more"}
                              </span>
                            </Typography>{" "}
                          </TableCell> */}

                          <TableCell align="left">
                            {" "}
                            <p
                              onClick={() => handleDeleteModalOpen(row?._id)}
                              style={{
                                fontWeight: "600",
                                fontSize: "16px",
                                color: "red",
                                cursor: "pointer",
                              }}
                            >
                              {isDeleteLoading ? (
                                <CircularProgress size={15} />
                              ) : (
                                "Delete"
                              )}
                            </p>{" "}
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
            bossId={deleteBossId}
          >
            <h1
              style={{
                fontSize: "22px",
                fontWeight: "bold",
                fontFamily: "Urbanist",
              }}
            >
              Delete?
            </h1>
            <p
              style={{
                marginTop: "10px",
                fontSize: "16px",
                fontFamily: "Urbanist",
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
                onClick={handleDeleteUser}
                style={{
                  padding: "8px 22px",
                  borderRadius: "30px",
                  backgroundColor: "#12188A",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Delete
              </p>
            </div>
          </DeleteModal>
        </>
      )}
    </div>
  );
}

const AllBosses = () => {
  const history = useNavigate();
  // let [data, setData] = React.useState([
  //   {
  //     name: "Segun Adebayo",
  //     email: "segunadebayo@email.com",
  //     linkedinURL: "https://www.linkedin.com/in/elon-musk/",
  //     company: "Google",
  //     industry: "Technology",
  //     function: "Information Technology",
  //     recommendation:
  //       "Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum ",
  //   },
  //   {
  //     name: "Segun Adebayo",
  //     email: "segunadebayo@email.com",
  //     linkedinURL: "https://www.linkedin.com/in/elon-musk/",
  //     company: "Google",
  //     industry: "Technology",
  //     function: "Information Technology",
  //     recommendation:
  //       "Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum ",
  //   },
  //   {
  //     name: "Segun Adebayo",
  //     email: "segunadebayo@email.com",
  //     linkedinURL: "https://www.linkedin.com/in/elon-musk/",
  //     company: "Google",
  //     industry: "Technology",
  //     function: "Information Technology",
  //     recommendation:
  //       "Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum ",
  //   },
  // ]);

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

      const response = await GetAllData(`boss/allBosses?userId=${userId}`);

      console.log("response: ", response);
      setData(response);
      // setFixedData(response);
    } catch (err) {
      console.log(err);
      setError("No Boss Record Found");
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

export default AllBosses;
