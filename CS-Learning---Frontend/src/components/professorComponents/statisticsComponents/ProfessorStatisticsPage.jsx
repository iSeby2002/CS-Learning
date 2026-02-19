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
    ButtonSx, MenuItemSx, OutlinedInputSx, ChartBoxSx
} from "./ProfessorStatisticsPage.styles";
import {
    Box,
    Button, FormControl,
    IconButton,
    InputBase, InputLabel, MenuItem, OutlinedInput, Select,
    Typography
} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";
import CustomizedSnackbars from "../../../commons/CustomizedSnackbars";
import LogoImage from "../../../commons/images/favicon.ico";
import SearchImage from "../../../commons/images/search.png";
import {useTheme} from "@mui/material/styles";
import { LineChart } from '@mui/x-charts/LineChart';
import axios from "axios";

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

const ProfessorStatisticsPage = () => {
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
        navigate(`/professor/professor?id=${loggedInUserId}`, {state: stateData});
    };

    const theme = useTheme();
    const [course, setCourse] = useState(null);

    const [courses, setCourses] = useState([]);

    const [chartData, setChartData] = useState([
        0,  // Jan
        0,  // Feb
        0,  // Mar
        0,  // Apr
        0,  // May
        0,  // Jun
        0,  // Jul
        0,  // Aug
        0,  // Sep
        0,  // Oct
        0,  // Nov
        0   // Dec
    ]);

    return (
        <div className="professorStatisticsPage" style={DivStyle}>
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
                <FormControl sx={{ m: 1, width: "30%" }}>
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

                            await axios.get(`http://localhost:5000/api/professor/GetEnrollmentsForCourseIdPerMonth/${selected.id}`, {
                                headers: {
                                    Authorization: `Bearer ${localStorage.getItem("token")}`
                                }
                            }).then((response: any) => {
                                const monthlyData = response.data;

                                // ordonăm lunile în ordine cronologică pentru chartData
                                const orderedMonths = [
                                    "January", "February", "March", "April", "May", "June",
                                    "July", "August", "September", "October", "November", "December"
                                ];

                                const chartValues = orderedMonths.map((month) => monthlyData[month] || 0);
                                setChartData(chartValues);
                            }).catch((error: any) => {
                                setOpen(true);
                                setSeverity("error");
                                setMessage(error.response.data.message);
                                setChartData(Array(12).fill(0));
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
                <Box sx={ChartBoxSx}>
                    <LineChart
                        xAxis={[
                            {
                                data: [...Array(12).keys()], // [0, 1, ..., 11]
                                label: 'Month',
                                valueFormatter: (value) => [
                                    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
                                    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
                                ][value],
                                scaleType: 'point'
                            }
                        ]}
                        yAxis={[
                            {
                                label: 'Number of enrolled students'
                            }
                        ]}
                        series={[
                            {
                                data: chartData,
                                color: "#9747FF"
                            },
                        ]}
                        height={300}
                    />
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

export default ProfessorStatisticsPage;