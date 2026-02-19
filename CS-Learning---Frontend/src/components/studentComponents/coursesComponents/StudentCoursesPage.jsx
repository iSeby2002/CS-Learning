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
    FilterBoxSx,
    ApplyFilterButtonSx,
    CalendarSx,
    OutlinedInputSx,
    MenuItemSx,
    CoursesBoxSx,
    CourseCardSx, CourseTitleSx, CourseDetailSx,
} from "./StudentCoursesPage.styles";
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
import CalendarImage from "../../../commons/images/calendar.png";
import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles';
import axios from "axios";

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

function getStyles(domain, domainOfInterest, theme) {
    return {
        fontWeight: domainOfInterest.includes(domain)
            ? theme.typography.fontWeightMedium
            : theme.typography.fontWeightRegular,
    };
}

const StudentCoursesPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const userIdFromUrl = queryParams.get('id');
    const loggedInUserId = localStorage.getItem("studentId");

    const [open, setOpen] = useState(false);
    const [severity, setSeverity] = useState("")
    const [message, setMessage] = useState("");
    const handleCloseSnackbar = () => {
        setOpen(false);
    };

    const handleNavClick = (route: string) => {
        const path = route.toLowerCase();
        if(path === "home"){
            navigate(`/student?id=${loggedInUserId}`, {state: location.state.student});
        } else if (path === "courses") {
            const stateData = { student: location.state.student, searchValue: "" };
            navigate(`/student/${path}?id=${loggedInUserId}`, {state: stateData});
        } else {
            navigate(`/student/${path}?id=${loggedInUserId}`, {state: location.state.student});
        }
    };
    const [searchValue, setSearchValue] = useState(location.state.searchValue? location.state.searchValue : "");
    const handleSearchClick = async () => {
        setStartDateValue(null);
        setEndDateValue(null);
        setDomainOfInterest("");

        const filterOptions = {
            startDate: null,
            endDate: null,
            domainOfInterest: "",
            searchValue: searchValue
        }

        await axios.post(`http://localhost:5000/api/student/FilterCourses/${loggedInUserId}`, filterOptions, {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        }).then((response: any) => {
            setFilteredCourses(response.data);
        }).catch((error: any) => {
            setOpen(true);
            setSeverity("error");
            setMessage(error.response.data.message);
        });
    };
    const handleNavSignOut = useCallback(() => {
        localStorage.setItem('auth', 'false');
        localStorage.removeItem('studentId');
        localStorage.removeItem('token');
        navigate('/signin');
    }, [navigate]);
    useEffect(() => {
        // If the clientId in the URL doesn't match the logged-in clientId, log out
        if (!loggedInUserId || userIdFromUrl !== loggedInUserId) {
            handleNavSignOut();
        } else {
            axios.get(`http://localhost:5000/api/student/GetCourses/${loggedInUserId}`, {
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }).then((response: any) => {
                setCourses(response.data);
                if (searchValue && searchValue.trim() !== "") {
                    handleSearchClick();
                } else {
                    setFilteredCourses(response.data);
                }
            }).catch((error: any) => {
                setOpen(true);
                setSeverity("error");
                setMessage(error.response.data.message);
                setCourses([]);
            });
            axios.get(`http://localhost:5000/api/student/GetDomainsOfInterest`, {
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }).then((response: any) => {
                setDomainsOfInterest(response.data);
            }).catch((error: any) => {
                setOpen(true);
                setSeverity("error");
                setMessage(error.response.data.message);
                setDomainsOfInterest([]);
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userIdFromUrl, loggedInUserId, handleNavSignOut]);

    const [courses, setCourses] = useState([]);
    const [filteredCourses, setFilteredCourses] = useState([]);
    const [domainsOfInterest, setDomainsOfInterest] = useState([]);
    const theme = useTheme();

    const [startDateValue, setStartDateValue] = useState(null);
    const [endDateValue, setEndDateValue] = useState(null);
    const [domainOfInterest, setDomainOfInterest] = useState("");

    const handleApplyFilter = async () => {
        const filterOptions = {
            startDate: startDateValue ? startDateValue.toDate() : null,
            endDate: endDateValue ? endDateValue.toDate() : null,
            domainOfInterest: domainOfInterest,
            searchValue: searchValue
        }

        await axios.post(`http://localhost:5000/api/student/FilterCourses/${loggedInUserId}`, filterOptions, {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        }).then((response: any) => {
            setFilteredCourses(response.data);
        }).catch((error: any) => {
            setOpen(true);
            setSeverity("error");
            setMessage(error.response.data.message);
        });
    };
    const handleResetFilter = () => {
        setSearchValue("");
        setStartDateValue();
        setEndDateValue();
        setDomainOfInterest("");
        setFilteredCourses(courses);
    };

    const handleClickCourse = (course) => {
        const stateData = {student: location.state.student, course: course};
        navigate(`/student/courses/enrollment?id=${location.state.student.id}`, {state: stateData});
    };

    return (
        <div className="studentCoursesPage" style={DivStyle}>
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
                            const route = label.toLowerCase() === "home" ? "/student" : `/student/${label.toLowerCase()}`;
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
                <Box sx={FilterBoxSx}>
                    {/* Left: Start Date, End Date, Combo Box */}
                    <Box sx={NavbarLeftSx}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <ThemeProvider theme={themeCalendar}>
                                <DatePicker
                                    label="Start date"
                                    value={startDateValue}
                                    onChange={(newValue) => setStartDateValue(newValue)}
                                    slots={{
                                        openPickerIcon: () => (
                                            <img src={CalendarImage} alt="Calendar Icon" style={{ width: 24, height: 24 }} />
                                        )
                                    }}
                                    slotProps={{
                                        textField: {
                                            variant: "outlined",
                                            sx: CalendarSx
                                        }
                                    }}
                                />
                            </ThemeProvider>
                            <ThemeProvider theme={themeCalendar}>
                                <DatePicker
                                    label="End date"
                                    value={endDateValue}
                                    onChange={(newValue) => setEndDateValue(newValue)}
                                    slots={{
                                        openPickerIcon: () => (
                                            <img src={CalendarImage} alt="Calendar Icon" style={{ width: 24, height: 24 }} />
                                        )
                                    }}
                                    slotProps={{
                                        textField: {
                                            variant: "outlined",
                                            sx: CalendarSx
                                        }
                                    }}
                                />
                            </ThemeProvider>
                        </LocalizationProvider>
                        <FormControl sx={{ m: 1, width: 300 }}>
                            <InputLabel
                                id="demo-multiple-domainOfInterest-label"
                                sx={{
                                    color: domainOfInterest.length === 0 ? "#7D7D7D" : "#000000",
                                    "&.Mui-focused": {
                                        color: "#000000"
                                    }
                                }}
                            >
                                Choose Domain of Interest
                            </InputLabel>
                            <Select
                                labelId="demo-multiple-domainOfInterest-label"
                                id="demo-multiple-domainOfInterest"
                                value={domainOfInterest}
                                onChange={(e) => setDomainOfInterest(e.target.value)}
                                input={
                                    <OutlinedInput
                                        label="Domain Of Interest"
                                        sx={{
                                            ...OutlinedInputSx,
                                            color: domainOfInterest.length === 0 ? "#7D7D7D" : "#000000"
                                        }}
                                    />
                                }
                                MenuProps={MenuProps}
                                variant="outlined"
                            >
                                {domainsOfInterest.map((domain) => (
                                    <MenuItem
                                        key={domain}
                                        value={domain}
                                        style={getStyles(domain, domainsOfInterest, theme)}
                                        sx={MenuItemSx}
                                    >
                                        {domain}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Box>
                    {/* Right: Apply filters */}
                    <Box sx={NavbarLeftSx}>
                        <Button sx={ApplyFilterButtonSx} onClick={handleApplyFilter}>Apply filters</Button>
                        <Button sx={ApplyFilterButtonSx} onClick={handleResetFilter}>Reset filters</Button>
                    </Box>
                </Box>
                <Box sx={CoursesBoxSx}>
                    {filteredCourses.map((course) => (
                        <Box key={course.id} sx={CourseCardSx} onClick={() => handleClickCourse(course)}>
                            <Typography sx={CourseTitleSx}>{course.title}</Typography>
                            <Typography sx={CourseDetailSx}>Description: {course.description}</Typography>
                            <Typography sx={CourseDetailSx}>Domain of interest: {course.domainOfInterest}</Typography>
                            <Typography sx={CourseDetailSx}>Period: {dayjs(course.startDate).format("MM/DD/YYYY")} – {dayjs(course.endDate).format("MM/DD/YYYY")}</Typography>
                            <Typography sx={CourseDetailSx}>Sessions number: {course.sessionsNumber}</Typography>
                            <Typography sx={CourseDetailSx}>Price: {course.price}</Typography>
                            <Typography sx={CourseDetailSx}>Disponibility: {course.availability}</Typography>
                            <Typography sx={CourseDetailSx}>Languages: {course.languages}</Typography>
                        </Box>
                    ))}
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

export default StudentCoursesPage;