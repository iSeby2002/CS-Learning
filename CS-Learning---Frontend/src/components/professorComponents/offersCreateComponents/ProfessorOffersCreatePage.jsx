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
    TextFieldSx,
    MenuItemSx,
    OutlinedInputSx
} from "./ProfessorOffersCreatePage.styles";
import {
    Box,
    Button, FormControl,
    IconButton,
    InputBase, InputLabel, MenuItem, OutlinedInput, Select, TextField,
    Typography
} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";
import CustomizedSnackbars from "../../../commons/CustomizedSnackbars";
import LogoImage from "../../../commons/images/favicon.ico";
import SearchImage from "../../../commons/images/search.png";
import {useTheme} from "@mui/material/styles";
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

const ProfessorOffersCreatePage = () => {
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

    const handleSave = async () => {
        if (course == null) {
            setOpen(true);
            setSeverity("warning");
            setMessage("No course chosen.");
        } else if (discount === null) {
            setOpen(true);
            setSeverity("warning");
            setMessage("Discount field is required.");
        } else {
            const offer = {discount: discount};
            await axios.post(`http://localhost:5000/api/professor/CreateOffer/${course.id}`, offer,{
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }).then((response: any) => {
                setOpen(true);
                setSeverity("success");
                setMessage(response.data.message);

                setTimeout(() => {
                    navigate(`/professor/offers?id=${loggedInUserId}`, {state: location.state});
                }, 1000);
            }).catch((error: any) => {
                setOpen(true);
                setSeverity("error");
                setMessage(error.response.data.message);
            });
        }
    };
    const handleBack = () => {
        navigate(`/professor/offers?id=${loggedInUserId}`, {state: location.state});
    };

    const [discount, setDiscount] = useState(null);
    const theme = useTheme();
    const [course, setCourse] = useState(null);

    const [courses, setCourses] = useState([]);

    return (
        <div className="professorOffersCreatePage" style={DivStyle}>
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
                <FormControl sx={{ m: 1, width: "80%" }}>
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
                        onChange={(event) => setCourse(event.target.value)}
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
                <TextField
                    id="discountField"
                    label="Discount"
                    name="discountField"
                    required
                    value={discount}
                    variant="outlined"
                    onChange={(e) => setDiscount(e.target.value)}
                    sx={TextFieldSx}
                />
                <Box sx={ButtonBoxSx}>
                    <Button sx={ButtonSx} onClick={handleBack}>Back</Button>
                    <Button sx={ButtonSx} onClick={handleSave}>Save</Button>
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

export default ProfessorOffersCreatePage;