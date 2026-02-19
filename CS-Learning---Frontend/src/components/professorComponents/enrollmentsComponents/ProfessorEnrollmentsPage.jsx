import React, {useCallback, useEffect, useState} from "react";
import {
    CenterBoxSx,
    DivStyle,
    NavbarBoxSx,
    NavbarLeftSx,
    LogoTextSx,
    NavLinksSx,
    NavButtonSx,
    SearchBoxSx,
    SearchInputSx,
    SignInButtonSx,
    SearchIconButtonSx,
    NavbarCenterSx,
    ButtonBoxSx,
    ButtonSx,
    MenuItemSx,
    OutlinedInputSx,
    TitleTypoSx,
    TableBoxSx,
    TableSx,
    RightBoxSx,
    MiddleBoxSx,
    LeftBoxSx,
    SelectBoxSx
} from "./ProfessorEnrollmentsPage.styles";
import {
    Box,
    Button, createTheme, FormControl,
    IconButton,
    InputBase, InputLabel, MenuItem, OutlinedInput, Select, ThemeProvider,
    Typography
} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";
import CustomizedSnackbars from "../../../commons/CustomizedSnackbars";
import LogoImage from "../../../commons/images/favicon.ico";
import SearchImage from "../../../commons/images/search.png";
import {useTheme} from "@mui/material/styles";
import {DataGrid, GridColDef} from "@mui/x-data-grid";
import {LocalizationProvider} from "@mui/x-date-pickers/LocalizationProvider";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import {DateCalendar} from "@mui/x-date-pickers";
import axios from "axios";
import dayjs from "dayjs";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
    PaperProps: {
        style: {
            maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
            width: 250,
        },
    },
};

function getStyles(c, course, theme) {
    return {
        fontWeight: course.includes(c)
            ? theme.typography.fontWeightMedium
            : theme.typography.fontWeightRegular,
    };
}

const theme2 = createTheme({
    components: {
        MuiDataGrid: {
            styleOverrides: {
                root: {
                    '--DataGrid-containerBackground': "#607AF1", // Change this to your desired background color
                },
            },
        },
    },
});

const themeCalendar = createTheme({
    components: {
        MuiPickersDay: {
            styleOverrides: {
                root: {
                    '&.Mui-selected': {
                        backgroundColor: '#9747FF',
                        color: '#fff',
                        '&:hover': {
                            backgroundColor: '#9747FF'
                        }
                    },
                    '&:hover': {
                        backgroundColor: '#607AF1',
                        color: '#fff'
                    },
                }
            }
        }
    }
});

function DataTable2({columns, rows }: { columns: GridColDef[], rows: any[] => void }) {
    const adjustedColumns = columns.map((column) => ({
        ...column,
        flex: 1, // Each column will take an equal part of the available space
    }));

    return (
        <DataGrid
            rows={rows}
            columns={adjustedColumns}
            pageSize={rows.length}
            disableColumnMenu={true}
            hideFooter
            sx={TableSx}
        />
    );
}

const ProfessorEnrollmentsPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const userIdFromUrl = queryParams.get('id');
    const loggedInUserId = localStorage.getItem("professorId");

    const [open, setOpen] = useState(false);
    const [severity, setSeverity] = useState("")
    const [message, setMessage] = useState("");
    const handleCloseSnackbar = () => {
        setOpen(false);
    };

    const handleNavClick = (route: string) => {
        const path = route.toLowerCase();
        if(path === "home"){
            navigate(`/professor?id=${loggedInUserId}`, {state: location.state});
        } else if (path === "courses") {
            const stateData = { professor: location.state, searchValue: "" };
            navigate(`/professor/${path}?id=${loggedInUserId}`, {state: stateData});
        } else {
            navigate(`/professor/${path}?id=${loggedInUserId}`, {state: location.state});
        }
    };
    const [searchValue, setSearchValue] = useState("");
    const handleSearchClick = () => {
        const stateData = {professor: location.state, searchValue: searchValue};
        navigate(`/professor/courses?id=${loggedInUserId}`, {state: stateData});
    };
    const handleNavSignOut = useCallback(() => {
        localStorage.setItem('auth', 'false');
        localStorage.removeItem('professorId');
        localStorage.removeItem('token');
        navigate('/signin');
    }, [navigate]);
    useEffect(() => {
        // If the clientId in the URL doesn't match the logged-in clientId, log out
        if (!loggedInUserId || userIdFromUrl !== loggedInUserId) {
            handleNavSignOut();
        } else {
            const filterOptions = { searchValue: "" }
            axios.post(`http://localhost:5000/api/professor/GetCoursesByProfessorId/${loggedInUserId}`, filterOptions, {
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }).then((response: any) => {
                setCourses(response.data);
            }).catch((error: any) => {
                setOpen(true);
                setSeverity("error");
                setMessage(error.response.data.message);
                setCourses([]);
            });
        }
    }, [userIdFromUrl, loggedInUserId, handleNavSignOut]);

    const handleBack = () => {
        const stateData = { professor: location.state, searchValue: "" };
        navigate(`/professor/courses?id=${loggedInUserId}`, {state: stateData});
    };

    const theme = useTheme();
    const [course, setCourse] = useState(null);

    const [courses, setCourses] = useState([]);

    const columnsStudents = [
        { field: 'id', headerName: 'Id' },
        { field: 'name', headerName: 'Name' },
        { field: 'email', headerName: 'E-mail' }
    ];
    const [students, setStudents] = useState([]);

    const [selectedDate, setSelectedDate] = useState(null);
    const handleSelect = () => {
        if(!course){
            setOpen(true);
            setSeverity("warning");
            setMessage("No course selected.");
            setStudents([]);
        }else if(!selectedDate){
            setOpen(true);
            setSeverity("warning");
            setMessage("No date selected.");
            setStudents([]);
        }else{
            const data = {
                courseId: course.id,
                selectedDate: selectedDate.toDate()
            }
            axios.post(`http://localhost:5000/api/professor/GetStudentsByCourseIdAndDate`, data, {
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }).then((response: any) => {
                setStudents(response.data);
            }).catch((error: any) => {
                setOpen(true);
                setSeverity("error");
                setMessage(error.response.data.message);
                setStudents([]);
            });
        }
    };

    const [enrollmentRange, setEnrollmentRange] = useState({ firstDate: null, lastDate: null });

    return (
        <div className="professorEnrollmentsPage" style={DivStyle}>
            <Box sx={NavbarBoxSx}>
                {/* Left: Logo + Nume */}
                <Box sx={NavbarLeftSx}>
                    <img src={LogoImage} alt="Logo" style={{ height: "45px", borderRadius: "14px" }} />
                    <Typography sx={LogoTextSx}>CS-Learning</Typography>
                </Box>
                {/* Center: Nav buttons + Search */}
                <Box sx={NavbarCenterSx}>
                    <Box sx={NavLinksSx}>
                        {["Home", "Courses", "Offers", "Contact"].map((label) => {
                            const route = label.toLowerCase() === "home" ? "/professor" : `/professor/${label.toLowerCase()}`;
                            const isActive = location.pathname === route;

                            return (
                                <Button
                                    key={label}
                                    sx={{
                                        ...NavButtonSx,
                                        ...(isActive && { backgroundColor: "#212329" }) // ✅ stil activ
                                    }}
                                    onClick={() => handleNavClick(label)}
                                >
                                    {label}
                                </Button>
                            );
                        })}
                    </Box>
                    <Box sx={SearchBoxSx}>
                        <InputBase
                            placeholder="Search"
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            sx={SearchInputSx}
                        />
                        <IconButton onClick={handleSearchClick} sx={SearchIconButtonSx}>
                            <img
                                src={SearchImage}
                                alt="SearchImage"
                                style={{ height: "20px", width: "20px" }}
                            />
                        </IconButton>
                    </Box>
                </Box>
                {/* Right: Sign In */}
                <Button sx={SignInButtonSx} onClick={handleNavSignOut}>Sign out</Button>
            </Box>
            <Box sx={CenterBoxSx}>
                <FormControl sx={{ mb: "2%", width: "30%" }}>
                    <InputLabel
                        id="course-select-label"
                        sx={{
                            color: !course ? "#7D7D7D" : "#000000",
                            "&.Mui-focused": {
                                color: "#000000"
                            }
                        }}
                    >
                        Choose Course
                    </InputLabel>
                    <Select
                        labelId="course-select-label"
                        id="course-select"
                        value={course}
                        onChange={async (event) => {
                            const selected = event.target.value;
                            setCourse(selected);

                            await axios.get(`http://localhost:5000/api/professor/GetEnrollmentsForCourseId/${selected.id}`, {
                                headers: {
                                    Authorization: `Bearer ${localStorage.getItem("token")}`
                                }
                            }).then((response: any) => {
                                setEnrollmentRange({
                                    firstDate: dayjs(response.data.firstDate),
                                    lastDate: dayjs(response.data.lastDate)
                                });
                            }).catch((error: any) => {
                                setOpen(true);
                                setSeverity("error");
                                setMessage(error.response.data.message);
                                setEnrollmentRange({ firstDate: null, lastDate: null });
                            });
                        }}
                        input={
                            <OutlinedInput
                                label="Course"
                                sx={{
                                    ...OutlinedInputSx,
                                    color: !course ? "#7D7D7D" : "#000000"
                                }}
                            />
                        }
                        MenuProps={MenuProps}
                        variant="outlined"
                        renderValue={(selected) => selected ? selected.title : ""}
                    >
                        {courses.map((c) => (
                            <MenuItem
                                key={c.id}
                                value={c}
                                style={getStyles(c, course ? [course] : [], theme)}
                                sx={MenuItemSx}
                            >
                                {c.title}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <Box sx={MiddleBoxSx}>
                    <Box sx={LeftBoxSx}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <ThemeProvider theme={themeCalendar}>
                                <DateCalendar
                                    sx={{overflowY: "auto"}}
                                    value={selectedDate}
                                    onChange={(newValue) => setSelectedDate(newValue)}
                                    shouldDisableDate={(day) => {
                                        const { firstDate, lastDate } = enrollmentRange;
                                        if (!firstDate || !lastDate) return true;

                                        return day.isBefore(firstDate, 'day') || day.isAfter(lastDate, 'day');
                                    }}
                                />
                            </ThemeProvider>
                        </LocalizationProvider>
                        <Box sx={SelectBoxSx}>
                            <Button sx={ButtonSx} onClick={handleSelect}>Select</Button>
                        </Box>
                    </Box>
                    <Box sx={RightBoxSx}>
                        <Typography sx={TitleTypoSx}>
                            Students List
                        </Typography>
                        <Box sx={TableBoxSx}>
                            <ThemeProvider theme={theme2}>
                                <DataTable2 columns={columnsStudents} rows={students}/>
                            </ThemeProvider>
                        </Box>
                    </Box>
                </Box>
                <Box sx={ButtonBoxSx}>
                    <Button sx={ButtonSx} onClick={handleBack}>Back</Button>
                </Box>
            </Box>
            <CustomizedSnackbars
                open={open}
                severity={severity}
                message={message}
                onClose={handleCloseSnackbar}
            />
        </div>
    );
}

export default ProfessorEnrollmentsPage;