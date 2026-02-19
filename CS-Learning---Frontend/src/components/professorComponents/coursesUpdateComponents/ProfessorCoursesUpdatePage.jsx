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
    CalendarSx,
    TextFieldSx
} from "./ProfessorCoursesUpdatePage.styles";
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
import {createTheme, ThemeProvider} from "@mui/material/styles";
import {LocalizationProvider} from "@mui/x-date-pickers/LocalizationProvider";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import {DatePicker} from "@mui/x-date-pickers/DatePicker";
import CalendarImage from "../../../commons/images/calendar.png";
import dayjs from "dayjs";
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

const ProfessorCoursesUpdatePage = () => {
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
            navigate(`/professor?id=${loggedInUserId}`, {state: location.state.professor});
        } else if (path === "courses") {
            const stateData = { professor: location.state.professor, searchValue: "" };
            navigate(`/professor/${path}?id=${loggedInUserId}`, {state: stateData});
        } else {
            navigate(`/professor/${path}?id=${loggedInUserId}`, {state: location.state.professor});
        }
    };
    const [searchValue, setSearchValue] = useState("");
    const handleSearchClick = () => {
        const stateData = {professor: location.state.professor, searchValue: searchValue};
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
        }
    }, [userIdFromUrl, loggedInUserId, handleNavSignOut]);

    const handleUpdate = async () => {
        if (title === "" || description === "" || domainOfInterest === "" || startDate === null || endDate === null
            || sessionsNumber === null || price === null || availability === null || languages === "") {
            setOpen(true);
            setSeverity("warning");
            setMessage("All fields are required.");
        } else if (!startDate.isBefore(endDate)) {
            setOpen(true);
            setSeverity("warning");
            setMessage("Start date must be before end date.");
        } else if (startDate.isBefore(dayjs(), 'day')) {
            setOpen(true);
            setSeverity("warning");
            setMessage("Start date cannot be in the past.");
        } else {
            const course = {
                title: title,
                description: description,
                domainOfInterest: domainOfInterest,
                startDate: startDate.toDate(),
                endDate: endDate.toDate(),
                sessionsNumber: sessionsNumber,
                price: price,
                availability: availability,
                languages: languages
            };

            await axios.put(`http://localhost:5000/api/professor/UpdateCourse/${location.state.course.id}`, course, {
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }).then((response: any) => {
                setOpen(true);
                setSeverity("success");
                setMessage(response.data.message);

                setTimeout(() => {
                    const stateData = { professor: location.state.professor, searchValue: "" };
                    navigate(`/professor/courses?id=${loggedInUserId}`, {state: stateData});
                }, 1000);

            }).catch((error: any) => {
                setOpen(true);
                setSeverity("error");
                setMessage(error.response.data.message);
            });
        }
    };
    const handleBack = () => {
        const stateData = { professor: location.state.professor, searchValue: "" };
        navigate(`/professor/courses?id=${loggedInUserId}`, {state: stateData});
    };

    const [title, setTitle] = useState(location.state.course.title);
    const [description, setDescription] = useState(location.state.course.description);
    const [domainOfInterest, setDomainOfInterest] = useState(location.state.course.domainOfInterest);
    const [startDate, setStartDate] = useState(dayjs(location.state.course.startDate));
    const [endDate, setEndDate] = useState(dayjs(location.state.course.endDate));
    const [sessionsNumber, setSessionsNumber] = useState(location.state.course.sessionsNumber);
    const [price, setPrice] = useState(location.state.course.price);
    const [availability, setAvailability] = useState(location.state.course.availability);
    const [languages, setLanguages] = useState(location.state.course.languages);

    return (
        <div className="professorCoursesUpdatePage" style={DivStyle}>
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
                <TextField
                    id="titleField"
                    label="Title"
                    name="titleField"
                    required
                    value={title}
                    variant="outlined"
                    onChange={(e) => setTitle(e.target.value)}
                    sx={TextFieldSx}
                />
                <TextField
                    id="descriptionField"
                    label="Description"
                    name="descriptionField"
                    required
                    value={description}
                    variant="outlined"
                    onChange={(e) => setDescription(e.target.value)}
                    sx={TextFieldSx}
                />
                <TextField
                    id="domainOfInteresetField"
                    label="Domain of interest"
                    name="domainOfInterestField"
                    required
                    value={domainOfInterest}
                    variant="outlined"
                    onChange={(e) => setDomainOfInterest(e.target.value)}
                    sx={TextFieldSx}
                />
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <ThemeProvider theme={themeCalendar}>
                        <DatePicker
                            label="Start Date *"
                            value={startDate}
                            onChange={(newValue) => setStartDate(newValue)}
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
                            label="End Date *"
                            value={endDate}
                            onChange={(newValue) => setEndDate(newValue)}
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
                <TextField
                    id="sessionsNumberField"
                    label="Sessions number"
                    name="sessionsNumberField"
                    required
                    value={sessionsNumber}
                    variant="outlined"
                    onChange={(e) => setSessionsNumber(e.target.value)}
                    sx={TextFieldSx}
                />
                <TextField
                    id="priceField"
                    label="Price"
                    name="priceField"
                    required
                    value={price}
                    variant="outlined"
                    onChange={(e) => setPrice(e.target.value)}
                    sx={TextFieldSx}
                />
                <TextField
                    id="availabilityField"
                    label="Availability"
                    name="availabilityField"
                    required
                    value={availability}
                    variant="outlined"
                    onChange={(e) => setAvailability(e.target.value)}
                    sx={TextFieldSx}
                />
                <TextField
                    id="languagesField"
                    label="Languages"
                    name="languagesField"
                    required
                    value={languages}
                    variant="outlined"
                    onChange={(e) => setLanguages(e.target.value)}
                    sx={TextFieldSx}
                />
                <Box sx={ButtonBoxSx}>
                    <Button sx={ButtonSx} onClick={handleBack}>Back</Button>
                    <Button sx={ButtonSx} onClick={handleUpdate}>Update</Button>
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

export default ProfessorCoursesUpdatePage;