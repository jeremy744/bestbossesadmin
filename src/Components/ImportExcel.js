import * as XLSX from "xlsx";

const ImportExcel = ({apiData, setData}) =>{
    const allowedExtensions = ["vnd.openxmlformats-officedocument.spreadsheetml.sheet"];
    const changeHandler = (e) => {
        const reader = new FileReader()
        reader.readAsBinaryString(e.target.files[0])
        reader.onload = (e) => {
            const data = e.target.result
            const workbook = XLSX.read(data, {type: "binary"})
            const SheetNames = workbook.SheetNames[0]
            const sheet = workbook.Sheets[SheetNames]
            const parsedData = XLSX.utils.sheet_to_json(sheet)
            console.log(apiData,"data",parsedData)  
            console.log([...apiData,parsedData])  
            // setData()
       }
      };
    return(
        <>
        <label style={{
    width:"100%",
      minWidth:"fit-content",
      border: `1px solid #410660`,
      color: "#fff",
      borderRadius: "60px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "0.5rem",
      textTransform: "capitalize",
      padding: "7px 16px",
      fontWeight: 500,
      fontSize: "14px",
      color: "#fff",
      textOverflow: "ellipsis",
      overflow: "hidden",
      whiteSpace: "nowrap",
      backgroundColor: "#410660",
      cursor: "pointer",
      marginLeft:'10px'
      }}
       for="import-csv">
        Import
        </label>
        <input
        type="file"
        name="file"
        // accept=".xlxs"
        onChange={changeHandler}
        style={{ display: "block", margin: "10px auto" ,visibility:'hidden'}}
        id='import-csv'
      />
        </>
    )
}

export default ImportExcel;