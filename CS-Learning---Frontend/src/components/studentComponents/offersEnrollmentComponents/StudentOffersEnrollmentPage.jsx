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
    CourseBoxSx,
    FormBoxSx,
    CalendarSx,
    TextFieldSx,
    ButtonSx,
    FormTitleTypoSx,
    ButtonBoxSx,
    CourseTitleTypoSx, CourseDetaileTypoSx
} from "./StudentOffersEnrollmentPage.styles";
import {
    Box,
    Button,
    IconButton,
    InputBase, TextField,
    Typography
} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";
import CustomizedSnackbars from "../../../commons/CustomizedSnackbars";
import LogoImage from "../../../commons/images/favicon.ico";
import SearchImage from "../../../commons/images/search.png";
import CalendarImage from "../../../commons/images/calendar.png";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import axios from "axios";
import dayjs from "dayjs";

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

const StudentOffersEnrollmentPage = () => {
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
    const [searchValue, setSearchValue] = useState("");
    const handleSearchClick = () => {
        const stateData = {student: location.state.student, searchValue: searchValue};
        navigate(`/student/courses?id=${loggedInUserId}`, {state: stateData});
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
        }
    }, [userIdFromUrl, loggedInUserId, handleNavSignOut]);

    const [startDateValue, setStartDateValue] = useState(null);

    const handleEnroll = async () => {
        if (startDateValue === null) {
            setOpen(true);
            setSeverity("warning");
            setMessage("Start date field is required.");
        } else {
            const courseStart = dayjs(location.state.offer.course.startDate);
            const courseEnd = dayjs(location.state.offer.course.endDate);

            const isWithinRange =
                (startDateValue.isAfter(courseStart) && startDateValue.isBefore(courseEnd)) ||
                startDateValue.isSame(courseStart, 'day') || startDateValue.isSame(courseEnd, 'day');

            if (!isWithinRange) {
                setOpen(true);
                setSeverity("warning");
                setMessage("Start date must be within the period allocated to the course.");
            } else if (startDateValue.isBefore(dayjs(), 'day')) {
                setOpen(true);
                setSeverity("warning");
                setMessage("Start date cannot be in the past.");
            } else {
                const data = {
                    courseId: location.state.offer.course.id,
                    startDate: startDateValue.toDate()
                };
                await axios.post(`http://localhost:5000/api/student/Enroll/${loggedInUserId}`, data, {
                    headers: {
                        "content-type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }).then((response: any) => {
                    setOpen(true);
                    setSeverity("success");
                    setMessage(response.data.message);

                    setTimeout(() => {
                        navigate(`/student/offers?id=${loggedInUserId}`, {state: location.state.student});
                    }, 1000);
                }).catch((error: any) => {
                    setOpen(true);
                    setSeverity("error");
                    setMessage(error.response.data.message);
                });
            }
        }
    };

    const handleBack = () => {
        navigate(`/student/offers?id=${loggedInUserId}`, {state: location.state.student});
    };

    return (
        <div className="studentOffersEnrollmentPage" style={DivStyle}>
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
                {/* Left side: Course details */}
                <Box sx={CourseBoxSx}>
                    <Typography sx={CourseTitleTypoSx}>{location.state.offer.course.title}</Typography>
                    <Typography sx={CourseDetaileTypoSx}>Description: {location.state.offer.course.description}</Typography>
                    <Typography sx={CourseDetaileTypoSx}>Domain of interest: {location.state.offer.course.domainOfInterest}</Typography>
                    <Typography sx={CourseDetaileTypoSx}>Period: {dayjs(location.state.offer.course.startDate).format("MM/DD/YYYY")} – {dayjs(location.state.offer.course.endDate).format("MM/DD/YYYY")}</Typography>
                    <Typography sx={CourseDetaileTypoSx}>Sessions number: {location.state.offer.course.sessionsNumber}</Typography>
                    <Typography sx={CourseDetaileTypoSx}>
                        Price:&nbsp;
                        <span style={{ color: "#FF0000" }}>{location.state.offer.course.price}</span>
                        &nbsp;<span style={{ color: "#FFFFFF" }}>→</span>&nbsp;
                        <span style={{ color: "#00FF00" }}>{location.state.offer.newPrice}</span>
                    </Typography>
                    <Typography sx={CourseDetaileTypoSx}>Disponibility: {location.state.offer.course.availability}</Typography>
                    <Typography sx={CourseDetaileTypoSx}>Languages: {location.state.offer.course.languages}</Typography>
                </Box>
                {/* Right side: Enrollment Form */}
                <Box sx={FormBoxSx}>
                    <Typography sx={FormTitleTypoSx}>Enrollment Form</Typography>
                    <TextField
                        id="nameField"
                        label="Name"
                        name="nameField"
                        slotProps={{
                            input: {
                                readOnly: true,
                            },
                        }}
                        value={location.state.student.name}
                        variant="standard"
                        sx={TextFieldSx}
                    />
                    <TextField
                        id="emailField"
                        label="E-mail"
                        name="emailField"
                        slotProps={{
                            input: {
                                readOnly: true,
                            },
                        }}
                        value={location.state.student.email}
                        variant="standard"
                        sx={TextFieldSx}
                    />
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <ThemeProvider theme={themeCalendar}>
                            <DatePicker
                                label="Select Start Date"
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
                    </LocalizationProvider>
                    <Box sx={ButtonBoxSx}>
                        <Button sx={ButtonSx} onClick={handleBack}>Back</Button>
                        <Button sx={ButtonSx} onClick={handleEnroll}>Enroll</Button>
                    </Box>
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

export default StudentOffersEnrollmentPage;