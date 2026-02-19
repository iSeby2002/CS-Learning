import React, {useCallback, useEffect, useState} from "react";
import {
    HomepageImageStyle,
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
    NavbarCenterSx, TitleTextSx, SecondTextSx, ArrowDownSx, ChatbotWrapperSx, ChatbotImageStyle, CoordBoxSx
} from "./StudentHomePage.styles";
import {
    Box,
    Button,
    IconButton,
    InputBase,
    Typography
} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";
import HomepageImage from "../../../commons/images/homepage.jpg";
import LogoImage from "../../../commons/images/favicon.ico";
import SearchImage from "../../../commons/images/search.png";
import ChatbotImage from "../../../commons/images/chatbot.png";

const StudentHomePage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const userIdFromUrl = queryParams.get('id');
    const loggedInUserId = localStorage.getItem("studentId");

    const handleNavClick = (route: string) => {
        const path = route.toLowerCase();
        if(path === "home"){
            navigate(`/student?id=${loggedInUserId}`, {state: location.state});
        } else if (path === "courses") {
            const stateData = { student: location.state, searchValue: "" };
            navigate(`/student/${path}?id=${loggedInUserId}`, {state: stateData});
        } else {
            navigate(`/student/${path}?id=${loggedInUserId}`, {state: location.state});
        }
    };
    const [searchValue, setSearchValue] = useState("");
    const handleSearchClick = () => {
        const stateData = {student: location.state, searchValue: searchValue};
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

    const handleChatbot = () => {
        navigate(`/student/chatbot?id=${loggedInUserId}`, {state: location.state});
    }

    const [coords] = useState(JSON.parse(localStorage.getItem("userCoords")));
    const [locationDetails] = useState(JSON.parse(localStorage.getItem("userLocation")));

    return (
        <div className="studentHomePage" style={DivStyle}>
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
                <img src={HomepageImage} alt="HomepageImage" style={HomepageImageStyle} />
                <Typography sx={TitleTextSx}>Welcome</Typography>
                {coords && (
                    <Box sx={CoordBoxSx}>
                        <div><strong>Lat:</strong> {coords.lat.toFixed(4)}</div>
                        <div><strong>Lng:</strong> {coords.lng.toFixed(4)}</div>
                        {locationDetails && (
                            <div style={{ marginTop: "5px", color: "#FFFFFF" }}>
                                {locationDetails.city}, {locationDetails.country}
                            </div>
                        )}
                    </Box>
                )}
                <Typography sx={SecondTextSx}>Have any question, ask AI chat</Typography>
                <Typography sx={ArrowDownSx}>↓</Typography>
                <Box sx={ChatbotWrapperSx}>
                    <IconButton onClick={handleChatbot}>
                        <img src={ChatbotImage} alt="Chatbot" style={ChatbotImageStyle} />
                    </IconButton>
                </Box>
            </Box>
        </div>
    );
}

export default StudentHomePage;