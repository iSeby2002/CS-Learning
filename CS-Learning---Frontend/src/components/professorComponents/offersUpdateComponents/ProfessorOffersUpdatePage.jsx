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
    ButtonSx, TextFieldSx
} from "./ProfessorOffersUpdatePage.styles";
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
import axios from "axios";

const ProfessorOffersUpdatePage = () => {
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
        if (newDiscount === null) {
            setOpen(true);
            setSeverity("warning");
            setMessage("New discount field is required.");
        } else {
            const offer = {newDiscount: newDiscount};
            await axios.put(`http://localhost:5000/api/professor/UpdateOffer/${location.state.offer.id}`, offer, {
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }).then((response: any) => {
                setOpen(true);
                setSeverity("success");
                setMessage(response.data.message);

                setTimeout(() => {
                    navigate(`/professor/offers?id=${loggedInUserId}`, {state: location.state.professor});
                }, 1000);
            }).catch((error: any) => {
                setOpen(true);
                setSeverity("error");
                setMessage(error.response.data.message);
            });
        }
    };
    const handleBack = () => {
        navigate(`/professor/offers?id=${loggedInUserId}`, {state: location.state.professor});
    };

    const [newDiscount, setNewDiscount] = useState(null);

    return (
        <div className="professorOffersUpdatePage" style={DivStyle}>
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
                    id="courseTitleField"
                    label="Course Title"
                    name="courseTitleField"
                    slotProps={{
                        input: {
                            readOnly: true,
                        },
                    }}
                    value={location.state.offer.course.title}
                    variant="outlined"
                    sx={TextFieldSx}
                />
                <TextField
                    id="currentDiscountField"
                    label="Current Discount"
                    name="currentDiscountField"
                    slotProps={{
                        input: {
                            readOnly: true,
                        },
                    }}
                    value={location.state.offer.discount}
                    variant="outlined"
                    sx={TextFieldSx}
                />
                <TextField
                    id="newDiscountField"
                    label="New Discount"
                    name="newDiscountField"
                    required
                    value={newDiscount}
                    variant="outlined"
                    onChange={(e) => setNewDiscount(e.target.value)}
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

export default ProfessorOffersUpdatePage;